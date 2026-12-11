import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { hertzInvoiceApi } from "../api/hertzInvoiceApi";
import { toHertzInvoiceRequest } from "../api/hertzInvoiceMappers";
import { defaultValues } from "../constants/hertzInvoiceConstants";
import type { HertzInvoiceFormValues, HertzInvoiceResponse } from "../types/hertzInvoice.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useHertzInvoice() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const locations = useLookup("locations", ENDPOINTS.locations);
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const entry = useEntryForm<HertzInvoiceFormValues, HertzInvoiceResponse>({
    defaultValues,
    documentLabel: "Hertz invoice",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => hertzInvoiceApi.save(toHertzInvoiceRequest(values)),
  });
  return { entry, lookups: { agents, locations: { options: locations.data ?? [], loading: locations.isLoading }, accounts } };
}
