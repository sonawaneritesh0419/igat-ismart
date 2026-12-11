import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useSearchLookup } from "@/shared/hooks";
import { mantoAirlineReceiptApi } from "../api/mantoAirlineReceiptApi";
import { toMantoAirlineReceiptRequest } from "../api/mantoAirlineReceiptMappers";
import { defaultValues } from "../constants/mantoAirlineReceiptConstants";
import type { MantoAirlineReceiptFormValues, MantoAirlineReceiptResponse } from "../types/mantoAirlineReceipt.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useMantoAirlineReceipt() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const entry = useEntryForm<MantoAirlineReceiptFormValues, MantoAirlineReceiptResponse>({
    defaultValues,
    documentLabel: "Manto airline receipt",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => mantoAirlineReceiptApi.save(toMantoAirlineReceiptRequest(values)),
  });
  return { entry, lookups: { agents, accounts } };
}
