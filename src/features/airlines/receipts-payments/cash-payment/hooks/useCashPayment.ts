import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { cashPaymentApi } from "../api/cashPaymentApi";
import { prepareCashPaymentPayload, toCashPaymentRequest } from "../api/cashPaymentMappers";
import { defaultValues } from "../constants/cashPaymentConstants";
import type { CashPaymentFormValues, CashPaymentResponse } from "../types/cashPayment.types";
import { logCashPaymentEvent, logCashPaymentPayload } from "../utils/cashPaymentEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useCashPayment() {
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const employees = useLookup("employees", ENDPOINTS.employees);
  const entry = useEntryForm<CashPaymentFormValues, CashPaymentResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Cash payment",
    // Money screen: ask before saving
    confirmBeforeSave: true,
    saveRequest: (values) => logCashPaymentEvent("Submit", cashPaymentApi.save(toCashPaymentRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logCashPaymentPayload(prepareCashPaymentPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return { entry, lookups: { accounts, employees: { options: employees.data ?? [], loading: employees.isLoading } } };
}
