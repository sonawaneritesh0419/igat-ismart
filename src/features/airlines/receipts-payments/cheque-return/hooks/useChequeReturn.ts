import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup, fillFormValues } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { chequeReturnApi } from "../api/chequeReturnApi";
import { fromChequeReturnDetails, prepareChequeReturnPayload, toChequeReturnRequest } from "../api/chequeReturnMappers";
import { defaultValues } from "../constants/chequeReturnConstants";
import type { ChequeReturnDetails, ChequeReturnFormValues, ChequeReturnResponse } from "../types/chequeReturn.types";
import { logChequeReturnEvent, logChequeReturnPayload } from "../utils/chequeReturnEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useChequeReturn() {
  const banks = useLookup("banks", ENDPOINTS.banks);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<ChequeReturnFormValues, ChequeReturnResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Cheque return",
    // Money screen: ask before saving
    confirmBeforeSave: true,
    saveRequest: (values) => logChequeReturnEvent("Submit", chequeReturnApi.save(toChequeReturnRequest(values))),
    // Get details: send the search fields, the server returns the rest
    detailsRequest: (values) => logChequeReturnEvent("Get details", chequeReturnApi.details(cleanParams({ chequeMicr: values.chequeMicr, chequeNumber: values.chequeNumber }))),
    onDetails: (data, form) => {
      fillFormValues(form, fromChequeReturnDetails(data as ChequeReturnDetails | null));
    },
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logChequeReturnPayload(prepareChequeReturnPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return { entry, lookups: { banks: { options: banks.data ?? [], loading: banks.isLoading }, agents } };
}
