import { compactBody } from "@/shared/utils";
import type { ShortAndExcessFormValues, ShortAndExcessPayload, ShortAndExcessRequest } from "../types/shortAndExcess.types";

// Form -> backend body: trims text and drops blank fields. Checkboxes are kept as true / false.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toShortAndExcessRequest(values: ShortAndExcessFormValues): ShortAndExcessRequest {
  return compactBody(values) as ShortAndExcessRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareShortAndExcessPayload(values: ShortAndExcessFormValues): ShortAndExcessPayload {
  return { operation: "CREATE", data: toShortAndExcessRequest(values) };
}
