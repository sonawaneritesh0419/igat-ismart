import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { dealEntryApi } from "../api/dealEntryApi";
import { toDealEntryRequest } from "../api/dealEntryMappers";
import { defaultValues } from "../constants/dealEntryConstants";
import type { DealEntryFormValues, DealEntryResponse } from "../types/dealEntry.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useDealEntry() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<DealEntryFormValues, DealEntryResponse>({
    defaultValues,
    documentLabel: "Deal entry",
    saveRequest: (values) => dealEntryApi.save(toDealEntryRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, agents } };
}
