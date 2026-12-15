import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { incentivePayableApi } from "../api/incentivePayableApi";
import { toIncentivePayableRequest } from "../api/incentivePayableMappers";
import { defaultValues } from "../constants/incentivePayableConstants";
import type { IncentivePayableDetails, IncentivePayableFormValues, IncentivePayableLine, IncentivePayableResponse } from "../types/incentivePayable.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useIncentivePayable() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const locations = useLookup("locations", ENDPOINTS.locations);
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const [rows, setRows] = useState<IncentivePayableLine[]>([]);
  const entry = useEntryForm<IncentivePayableFormValues, IncentivePayableResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Incentive payable",
    saveRequest: (values) => incentivePayableApi.save(toIncentivePayableRequest(values)),
    // Get details: nivadlele filters pathvun oli server kadun
    detailsRequest: (values) => incentivePayableApi.details(cleanParams({ agent: values.agent, location: values.location, airline: values.airline, dateType: values.dateType, fromDate: values.fromDate, toDate: values.toDate })),
    onDetails: (data, form) => {
      const details = data as IncentivePayableDetails | null;
      void form;
      setRows(details?.rows ?? []);
    },
    afterSave: ({ form }) => {
      form.reset(defaultValues);
      setRows([]);
    },
  });
  return { entry, lookups: { agents, locations: { options: locations.data ?? [], loading: locations.isLoading }, airlines: { options: airlines.data ?? [], loading: airlines.isLoading } }, rows };
}
