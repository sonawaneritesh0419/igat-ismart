import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { orCommissionApi } from "../api/orCommissionApi";
import { prepareOrCommissionPayload, toOrCommissionRequest } from "../api/orCommissionMappers";
import { defaultValues } from "../constants/orCommissionConstants";
import type { OrCommissionDetails, OrCommissionFormValues, OrCommissionLine, OrCommissionResponse } from "../types/orCommission.types";
import { logOrCommissionEvent, logOrCommissionPayload } from "../utils/orCommissionEvents";

// Page hook: form, lookups, Get details and save in one place. The screen has no Axios call or URL.
export function useOrCommission() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const locations = useLookup("locations", ENDPOINTS.locations);
  const [rows, setRows] = useState<OrCommissionLine[]>([]);
  const entry = useEntryForm<OrCommissionFormValues, OrCommissionResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "OR commission",
    saveRequest: (values) => logOrCommissionEvent("Submit", orCommissionApi.save(toOrCommissionRequest(values))),
    // Get details: send the filters, the server returns the rows
    detailsRequest: (values) => logOrCommissionEvent("Get details", orCommissionApi.details(cleanParams({ airline: values.airline, station: values.station, location: values.location, fortnight: values.fortnight, month: values.month, saleOrRefund: values.saleOrRefund }))),
    onDetails: (data) => {
      setRows((data as OrCommissionDetails | null)?.rows ?? []);
    },
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logOrCommissionPayload(prepareOrCommissionPayload(values), response);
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
