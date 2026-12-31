import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { gsaCalculationApi } from "../api/gsaCalculationApi";
import { prepareGsaCalculationPayload, toGsaCalculationRequest } from "../api/gsaCalculationMappers";
import { defaultValues } from "../constants/gsaCalculationConstants";
import type { GsaCalculationDetails, GsaCalculationFormValues, GsaCalculationLine, GsaCalculationResponse } from "../types/gsaCalculation.types";
import { logGsaCalculationEvent, logGsaCalculationPayload } from "../utils/gsaCalculationEvents";

// Page hook: form, lookups, Get details and save in one place. The screen has no Axios call or URL.
export function useGsaCalculation() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const locations = useLookup("locations", ENDPOINTS.locations);
  const [rows, setRows] = useState<GsaCalculationLine[]>([]);
  const entry = useEntryForm<GsaCalculationFormValues, GsaCalculationResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "GSA calculation",
    saveRequest: (values) => logGsaCalculationEvent("Submit", gsaCalculationApi.save(toGsaCalculationRequest(values))),
    // Get details: send the filters, the server returns the rows
    detailsRequest: (values) => logGsaCalculationEvent("Get details", gsaCalculationApi.details(cleanParams({ airline: values.airline, saleOrRefund: values.saleOrRefund, fortnight: values.fortnight, month: values.month, gsaCommissionPercent: values.gsaCommissionPercent, station: values.station, location: values.location }))),
    onDetails: (data) => {
      setRows((data as GsaCalculationDetails | null)?.rows ?? []);
    },
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logGsaCalculationPayload(prepareGsaCalculationPayload(values), response);
      form.reset(defaultValues);
      setRows([]);
    },
  });

  // Cancel also clears the rows from Get details
  const cancel = () => {
    entry.cancel();
      setRows([]);
  };

  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, locations: { options: locations.data ?? [], loading: locations.isLoading } }, rows, cancel };
}
