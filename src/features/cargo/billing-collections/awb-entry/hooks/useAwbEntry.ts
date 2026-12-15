import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { awbEntryApi } from "../api/awbEntryApi";
import { toAwbEntryRequest } from "../api/awbEntryMappers";
import { defaultValues } from "../constants/awbEntryConstants";
import type { AwbEntryFormValues, AwbEntryResponse } from "../types/awbEntry.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useAwbEntry() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<AwbEntryFormValues, AwbEntryResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "AWB entry",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => awbEntryApi.save(toAwbEntryRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, agents } };
}
