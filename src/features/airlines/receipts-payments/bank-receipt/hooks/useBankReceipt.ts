import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { bankReceiptApi } from "../api/bankReceiptApi";
import { prepareBankReceiptPayload, toBankReceiptRequest } from "../api/bankReceiptMappers";
import { defaultValues } from "../constants/bankReceiptConstants";
import type { BankReceiptFormValues, BankReceiptResponse } from "../types/bankReceipt.types";
import { logBankReceiptEvent, logBankReceiptPayload } from "../utils/bankReceiptEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useBankReceipt() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const banks = useLookup("banks", ENDPOINTS.banks);
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const entry = useEntryForm<BankReceiptFormValues, BankReceiptResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Bank receipt",
    // Money screen: ask before saving
    confirmBeforeSave: true,
    saveRequest: (values) => logBankReceiptEvent("Submit", bankReceiptApi.save(toBankReceiptRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logBankReceiptPayload(prepareBankReceiptPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return {
    entry,
    lookups: {
      airlines: { options: airlines.data ?? [], loading: airlines.isLoading },
      banks: { options: banks.data ?? [], loading: banks.isLoading },
      accounts,
    },
  };
}
