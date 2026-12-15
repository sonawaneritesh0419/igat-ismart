import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useSearchLookup } from "@/shared/hooks";
import { CAB_SERVICE_API_MODULE } from "@/features/cab-service/shared";
import { jetstarReceiptApi } from "../api/jetstarReceiptApi";
import { toJetstarReceiptRequest } from "../api/jetstarReceiptMappers";
import { defaultValues } from "../constants/jetstarReceiptConstants";
import type { JetstarReceiptFormValues, JetstarReceiptResponse } from "../types/jetstarReceipt.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useJetstarReceipt() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const entry = useEntryForm<JetstarReceiptFormValues, JetstarReceiptResponse>({
    module: CAB_SERVICE_API_MODULE,
    defaultValues,
    documentLabel: "Jetstar receipt",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => jetstarReceiptApi.save(toJetstarReceiptRequest(values)),
  });
  return { entry, lookups: { agents, accounts } };
}
