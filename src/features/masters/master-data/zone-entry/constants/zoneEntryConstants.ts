import { pageMetaFromRoute } from "@/shared/components/common";
import type { CityCodeRow, ZoneEntryFormValues } from "../types/zoneEntry.types";

export const ROUTE_ID = "masters.zone-entry";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the zone entry master data.");

export const FORM_ID = "zone-entry-form";

// Zone dropdown. The old screen shows "Zone 1"; the full list is to be confirmed by the client.
export const ZONE_OPTIONS = [
  { value: "ZONE_1", label: "Zone 1" },
  { value: "ZONE_2", label: "Zone 2" },
  { value: "ZONE_3", label: "Zone 3" },
  { value: "ZONE_4", label: "Zone 4" },
  { value: "ZONE_5", label: "Zone 5" },
] as const;

// The old screen had 15 fixed city code boxes, so the + button stops at 15 rows
export const MAX_CITY_CODES = 15;

// A new empty city code row
export const emptyCityCode = (): CityCodeRow => ({ code: "" });

export const defaultValues: ZoneEntryFormValues = {
  zone: "ZONE_1",
  airline: "",
  tourCode: "",
  cityCodes: [emptyCityCode()],
};
