import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { MASTERS_API_MODULE } from "@/features/masters/shared";
import { zoneEntryApi } from "../api/zoneEntryApi";
import { toZoneEntryRequest } from "../api/zoneEntryMappers";
import { defaultValues } from "../constants/zoneEntryConstants";
import type { ZoneEntryFormValues, ZoneEntryResponse } from "../types/zoneEntry.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useZoneEntry() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<ZoneEntryFormValues, ZoneEntryResponse>({
    module: MASTERS_API_MODULE,
    defaultValues,
    documentLabel: "Zone entry",
    saveRequest: (values) => zoneEntryApi.save(toZoneEntryRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
