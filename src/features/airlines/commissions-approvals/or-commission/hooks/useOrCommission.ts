import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { orCommissionApi } from "../api/orCommissionApi";
import { toOrCommissionRequest } from "../api/orCommissionMappers";
import { defaultValues } from "../constants/orCommissionConstants";
import type { OrCommissionDetails, OrCommissionFormValues, OrCommissionLine, OrCommissionResponse } from "../types/orCommission.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useOrCommission() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const locations = useLookup("locations", ENDPOINTS.locations);
  const [rows, setRows] = useState<OrCommissionLine[]>([]);
  const entry = useEntryForm<OrCommissionFormValues, OrCommissionResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "OR commission",
    saveRequest: (values) => orCommissionApi.save(toOrCommissionRequest(values)),
    // Get details: nivadlele filters pathvun oli server kadun
    detailsRequest: (values) => orCommissionApi.details(cleanParams({ airline: values.airline, status: values.status, location: values.location, fortnight: values.fortnight, month: values.month, saleOrRefund: values.saleOrRefund })),
    onDetails: (data, form) => {
      const details = data as OrCommissionDetails | null;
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
