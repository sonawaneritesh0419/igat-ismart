import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { shortAndExcessApi } from "../api/shortAndExcessApi";
import { toShortAndExcessRequest } from "../api/shortAndExcessMappers";
import { defaultValues } from "../constants/shortAndExcessConstants";
import type { ShortAndExcessFormValues, ShortAndExcessResponse } from "../types/shortAndExcess.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useShortAndExcess() {
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const costCentres = useLookup("cost-centres", ENDPOINTS.costCentres);
  const entry = useEntryForm<ShortAndExcessFormValues, ShortAndExcessResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Short and excess",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => shortAndExcessApi.save(toShortAndExcessRequest(values)),
  });
  return { entry, lookups: { accounts, costCentres: { options: costCentres.data ?? [], loading: costCentres.isLoading } } };
}
