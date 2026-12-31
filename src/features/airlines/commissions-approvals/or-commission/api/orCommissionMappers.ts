import { compactBody } from "@/shared/utils";
import type { OrCommissionFormValues, OrCommissionPayload, OrCommissionRequest } from "../types/orCommission.types";

// Form -> backend body: trims text and drops blank fields.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toOrCommissionRequest(values: OrCommissionFormValues): OrCommissionRequest {
  return compactBody(values) as OrCommissionRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareOrCommissionPayload(values: OrCommissionFormValues): OrCommissionPayload {
  return { operation: "CREATE", data: toOrCommissionRequest(values) };
}
