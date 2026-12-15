import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { incentivePayableApi } from "../api/incentivePayableApi";
import { toIncentivePayableRequest } from "../api/incentivePayableMappers";
import { defaultValues } from "../constants/incentivePayableConstants";
import type { IncentivePayableDetails, IncentivePayableFormValues, IncentivePayableLine, IncentivePayableResponse } from "../types/incentivePayable.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useIncentivePayable() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const [rows, setRows] = useState<IncentivePayableLine[]>([]);
  const entry = useEntryForm<IncentivePayableFormValues, IncentivePayableResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "Incentive payable",
    saveRequest: (values) => incentivePayableApi.save(toIncentivePayableRequest(values)),
    // Get details: nivadlele filters pathvun oli server kadun
    detailsRequest: (values) => incentivePayableApi.details(cleanParams({ iataAgent: values.iataAgent, iataCode: values.iataCode, agentName: values.agentName, dateType: values.dateType, fromDate: values.fromDate, toDate: values.toDate, airline: values.airline })),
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
  return { entry, lookups: { agents, airlines: { options: airlines.data ?? [], loading: airlines.isLoading } }, rows };
}
