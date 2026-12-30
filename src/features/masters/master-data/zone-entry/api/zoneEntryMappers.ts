import { compactBody } from "@/shared/utils";
import type { ZoneEntryFormValues, ZoneEntryPayload, ZoneEntryRequest } from "../types/zoneEntry.types";

// Form -> backend body: trims text, drops blank fields, and turns the city code rows
// into a plain list of filled codes (empty rows are left out).
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toZoneEntryRequest(values: ZoneEntryFormValues): ZoneEntryRequest {
  const { cityCodes, ...rest } = values;
  const body = compactBody(rest) as ZoneEntryRequest;
  const codes = (cityCodes ?? []).map((row) => (row?.code ?? "").trim()).filter(Boolean);
  if (codes.length) body.cityCodes = codes;
  return body;
}

// Complete API-ready payload (same data as the save request), logged after a successful save
export function prepareZoneEntryPayload(values: ZoneEntryFormValues): ZoneEntryPayload {
  return { operation: "CREATE", data: toZoneEntryRequest(values) };
}
