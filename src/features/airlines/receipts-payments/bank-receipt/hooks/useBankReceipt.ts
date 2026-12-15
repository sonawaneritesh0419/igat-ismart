import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { bankReceiptApi } from "../api/bankReceiptApi";
import { toBankReceiptRequest } from "../api/bankReceiptMappers";
import { defaultValues } from "../constants/bankReceiptConstants";
import type { BankReceiptFormValues, BankReceiptResponse } from "../types/bankReceipt.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useBankReceipt() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const banks = useLookup("banks", ENDPOINTS.banks);
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const entry = useEntryForm<BankReceiptFormValues, BankReceiptResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Bank receipt",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => bankReceiptApi.save(toBankReceiptRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, banks: { options: banks.data ?? [], loading: banks.isLoading }, accounts } };
}
