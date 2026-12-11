import { compactBody } from "@/shared/utils";
import type { ZoneEntryFormValues, ZoneEntryRequest } from "../types/zoneEntry.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toZoneEntryRequest(values: ZoneEntryFormValues): ZoneEntryRequest {
  return compactBody(values) as ZoneEntryRequest;
}
