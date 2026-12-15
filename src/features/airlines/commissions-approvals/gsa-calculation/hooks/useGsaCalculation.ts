import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { gsaCalculationApi } from "../api/gsaCalculationApi";
import { toGsaCalculationRequest } from "../api/gsaCalculationMappers";
import { defaultValues } from "../constants/gsaCalculationConstants";
import type { GsaCalculationDetails, GsaCalculationFormValues, GsaCalculationLine, GsaCalculationResponse } from "../types/gsaCalculation.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useGsaCalculation() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const locations = useLookup("locations", ENDPOINTS.locations);
  const [rows, setRows] = useState<GsaCalculationLine[]>([]);
  const entry = useEntryForm<GsaCalculationFormValues, GsaCalculationResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "GSA calculation",
    saveRequest: (values) => gsaCalculationApi.save(toGsaCalculationRequest(values)),
    // Get details: nivadlele filters pathvun oli server kadun
    detailsRequest: (values) => gsaCalculationApi.details(cleanParams({ airline: values.airline, saleOrRefund: values.saleOrRefund, fortnight: values.fortnight, month: values.month, gsaCommissionPercent: values.gsaCommissionPercent, status: values.status, location: values.location })),
    onDetails: (data, form) => {
      const details = data as GsaCalculationDetails | null;
      void form;
      setRows(details?.rows ?? []);
    },
    afterSave: ({ form }) => {
      form.reset(defaultValues);
      setRows([]);
    },
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, locations: { options: locations.data ?? [], loading: locations.isLoading } }, rows };
}
