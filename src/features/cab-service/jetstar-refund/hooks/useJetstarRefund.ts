import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useSearchLookup } from "@/shared/hooks";
import { CAB_SERVICE_API_MODULE } from "@/features/cab-service/shared";
import { jetstarRefundApi } from "../api/jetstarRefundApi";
import { toJetstarRefundRequest } from "../api/jetstarRefundMappers";
import { defaultValues } from "../constants/jetstarRefundConstants";
import type { JetstarRefundFormValues, JetstarRefundResponse } from "../types/jetstarRefund.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useJetstarRefund() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<JetstarRefundFormValues, JetstarRefundResponse>({
    module: CAB_SERVICE_API_MODULE,
    defaultValues,
    documentLabel: "Jetstar refund",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => jetstarRefundApi.save(toJetstarRefundRequest(values)),
  });
  return { entry, lookups: { agents } };
}
