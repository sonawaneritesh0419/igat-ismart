import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { cashReceiptApi } from "../api/cashReceiptApi";
import { toCashReceiptRequest } from "../api/cashReceiptMappers";
import { defaultValues } from "../constants/cashReceiptConstants";
import type { CashReceiptFormValues, CashReceiptResponse } from "../types/cashReceipt.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useCashReceipt() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const employees = useLookup("employees", ENDPOINTS.employees);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<CashReceiptFormValues, CashReceiptResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Cash receipt",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => cashReceiptApi.save(toCashReceiptRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, accounts, employees: { options: employees.data ?? [], loading: employees.isLoading }, agents } };
}
