import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { incentivePayableApi } from "../api/incentivePayableApi";
import { prepareIncentivePayablePayload, toIncentivePayableRequest } from "../api/incentivePayableMappers";
import { defaultValues } from "../constants/incentivePayableConstants";
import type { IncentivePayableDetails, IncentivePayableFormValues, IncentivePayableLine, IncentivePayableResponse } from "../types/incentivePayable.types";
import { logIncentivePayableEvent, logIncentivePayablePayload } from "../utils/incentivePayableEvents";

// Page hook: form, lookups, Get details and save in one place. The screen has no Axios call or URL.
export function useIncentivePayable() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const locations = useLookup("locations", ENDPOINTS.locations);
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const [rows, setRows] = useState<IncentivePayableLine[]>([]);
  const entry = useEntryForm<IncentivePayableFormValues, IncentivePayableResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Incentive payable",
    saveRequest: (values) => logIncentivePayableEvent("Submit", incentivePayableApi.save(toIncentivePayableRequest(values))),
    // Get details: send the filters, the server returns the rows
    detailsRequest: (values) => logIncentivePayableEvent("Get details", incentivePayableApi.details(cleanParams({ agent: values.agent, location: values.location, airline: values.airline, dateType: values.dateType, fromDate: values.fromDate, toDate: values.toDate }))),
    onDetails: (data) => {
      setRows((data as IncentivePayableDetails | null)?.rows ?? []);
    },
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logIncentivePayablePayload(prepareIncentivePayablePayload(values), response);
      form.reset(defaultValues);
      setRows([]);
    },
  });

  // Cancel also clears the rows from Get details
  const cancel = () => {
    entry.cancel();
      setRows([]);
  };

  return { entry, lookups: { agents, locations: { options: locations.data ?? [], loading: locations.isLoading }, airlines: { options: airlines.data ?? [], loading: airlines.isLoading } }, rows, cancel };
}
