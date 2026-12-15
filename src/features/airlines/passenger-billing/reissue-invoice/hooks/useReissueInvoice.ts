import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { reissueInvoiceApi } from "../api/reissueInvoiceApi";
import { toReissueInvoiceRequest } from "../api/reissueInvoiceMappers";
import { defaultValues } from "../constants/reissueInvoiceConstants";
import type { ReissueInvoiceFormValues, ReissueInvoiceResponse } from "../types/reissueInvoice.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useReissueInvoice() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<ReissueInvoiceFormValues, ReissueInvoiceResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Reissue invoice",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => reissueInvoiceApi.save(toReissueInvoiceRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, agents } };
}
