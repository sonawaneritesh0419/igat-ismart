import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { cashReceiptApi } from "../api/cashReceiptApi";
import { prepareCashReceiptPayload, toCashReceiptRequest } from "../api/cashReceiptMappers";
import { defaultValues } from "../constants/cashReceiptConstants";
import type { CashReceiptFormValues, CashReceiptResponse } from "../types/cashReceipt.types";
import { logCashReceiptEvent, logCashReceiptPayload } from "../utils/cashReceiptEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useCashReceipt() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const employees = useLookup("employees", ENDPOINTS.employees);
  const entry = useEntryForm<CashReceiptFormValues, CashReceiptResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Cash receipt",
    // Money screen: ask before saving
    confirmBeforeSave: true,
    saveRequest: (values) => logCashReceiptEvent("Submit", cashReceiptApi.save(toCashReceiptRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logCashReceiptPayload(prepareCashReceiptPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return {
    entry,
    lookups: {
      airlines: { options: airlines.data ?? [], loading: airlines.isLoading },
      accounts,
      employees: { options: employees.data ?? [], loading: employees.isLoading },
    },
  };
}
