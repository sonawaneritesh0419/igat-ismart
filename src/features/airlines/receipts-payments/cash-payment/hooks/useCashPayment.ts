import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { cashPaymentApi } from "../api/cashPaymentApi";
import { toCashPaymentRequest } from "../api/cashPaymentMappers";
import { defaultValues } from "../constants/cashPaymentConstants";
import type { CashPaymentFormValues, CashPaymentResponse } from "../types/cashPayment.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useCashPayment() {
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const employees = useLookup("employees", ENDPOINTS.employees);
  const entry = useEntryForm<CashPaymentFormValues, CashPaymentResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Cash payment",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => cashPaymentApi.save(toCashPaymentRequest(values)),
  });
  return { entry, lookups: { accounts, employees: { options: employees.data ?? [], loading: employees.isLoading } } };
}
