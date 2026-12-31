import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { adhocDealApprovalApi } from "../api/adhocDealApprovalApi";
import { prepareAdhocDealApprovalPayload, toAdhocDealApprovalRequest } from "../api/adhocDealApprovalMappers";
import { defaultValues } from "../constants/adhocDealApprovalConstants";
import type { AdhocDealApprovalFormValues, AdhocDealApprovalResponse } from "../types/adhocDealApproval.types";
import { logAdhocDealApprovalEvent, logAdhocDealApprovalPayload } from "../utils/adhocDealApprovalEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useAdhocDealApproval() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<AdhocDealApprovalFormValues, AdhocDealApprovalResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Adhoc deal approval",
    saveRequest: (values) => logAdhocDealApprovalEvent("Submit", adhocDealApprovalApi.save(toAdhocDealApprovalRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logAdhocDealApprovalPayload(prepareAdhocDealApprovalPayload(values), response);
      form.reset(defaultValues);
    },
  });

  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, agents } };
}
