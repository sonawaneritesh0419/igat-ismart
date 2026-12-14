import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { cassAwbEntryApi } from "../api/cassAwbEntryApi";
import { toCassAwbEntryRequest } from "../api/cassAwbEntryMappers";
import { defaultValues } from "../constants/cassAwbEntryConstants";
import type { CassAwbEntryFormValues, CassAwbEntryResponse } from "../types/cassAwbEntry.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useCassAwbEntry() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<CassAwbEntryFormValues, CassAwbEntryResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "CASS AWB entry",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => cassAwbEntryApi.save(toCassAwbEntryRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, agents } };
}
