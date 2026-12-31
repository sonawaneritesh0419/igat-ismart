import { compactBody } from "@/shared/utils";
import type { UpdationsFormValues, UpdationsPayload, UpdationsRequest } from "../types/updations.types";

// Form -> backend body: trims text and drops blank fields.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toUpdationsRequest(values: UpdationsFormValues): UpdationsRequest {
  return compactBody(values) as UpdationsRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareUpdationsPayload(values: UpdationsFormValues): UpdationsPayload {
  return { operation: "CREATE", data: toUpdationsRequest(values) };
}
