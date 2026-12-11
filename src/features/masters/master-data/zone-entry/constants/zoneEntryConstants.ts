import { pageMetaFromRoute } from "@/shared/components/common";
import type { ZoneEntryFormValues } from "../types/zoneEntry.types";

export const ROUTE_ID = "masters.zone-entry";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the zone entry master data.");

export const FORM_ID = "zone-entry-form";

export const defaultValues: ZoneEntryFormValues = {
  zone: "",
  airline: "",
  tourCode: "",
  cityCodes: "",
};
