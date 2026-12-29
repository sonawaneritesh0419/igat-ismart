import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { MASTERS_API_MODULE } from "@/features/masters/shared";
import { zoneEntryApi } from "../api/zoneEntryApi";
import { prepareZoneEntryPayload, toZoneEntryRequest } from "../api/zoneEntryMappers";
import { defaultValues } from "../constants/zoneEntryConstants";
import type { ZoneEntryFormValues, ZoneEntryResponse } from "../types/zoneEntry.types";
import { logZoneEntryEvent, logZoneEntryPayload } from "../utils/zoneEntryEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useZoneEntry() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<ZoneEntryFormValues, ZoneEntryResponse>({
    module: MASTERS_API_MODULE,
    defaultValues,
    documentLabel: "Zone entry",
    saveRequest: (values) => logZoneEntryEvent("Submit", zoneEntryApi.save(toZoneEntryRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    // (the reset also brings the city codes back to one empty row)
    afterSave: ({ form, response, values }) => {
      logZoneEntryPayload(prepareZoneEntryPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
