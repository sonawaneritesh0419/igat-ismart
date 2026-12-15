import { ENDPOINTS } from "@/shared/api";
import { fillFormValues, useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { chequeReturnApi } from "../api/chequeReturnApi";
import { toChequeReturnRequest } from "../api/chequeReturnMappers";
import { defaultValues } from "../constants/chequeReturnConstants";
import type { ChequeReturnDetails, ChequeReturnFormValues, ChequeReturnResponse } from "../types/chequeReturn.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useChequeReturn() {
  const banks = useLookup("banks", ENDPOINTS.banks);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<ChequeReturnFormValues, ChequeReturnResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Cheque return",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => chequeReturnApi.save(toChequeReturnRequest(values)),
    // Get details: chequeNumber pathvun baki mahiti server kadun
    detailsRequest: (values) => chequeReturnApi.details(cleanParams({ chequeNumber: values.chequeNumber })),
    onDetails: (data, form) => {
      const details = data as ChequeReturnDetails | null;
      fillFormValues(form, details?.values);
    },
  });
  return { entry, lookups: { banks: { options: banks.data ?? [], loading: banks.isLoading }, agents } };
}
