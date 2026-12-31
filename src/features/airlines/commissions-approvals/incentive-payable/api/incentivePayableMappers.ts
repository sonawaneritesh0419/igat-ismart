import { compactBody } from "@/shared/utils";
import type { IncentivePayableFormValues, IncentivePayablePayload, IncentivePayableRequest } from "../types/incentivePayable.types";

// Form -> backend body: trims text and drops blank fields.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toIncentivePayableRequest(values: IncentivePayableFormValues): IncentivePayableRequest {
  return compactBody(values) as IncentivePayableRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareIncentivePayablePayload(values: IncentivePayableFormValues): IncentivePayablePayload {
  return { operation: "CREATE", data: toIncentivePayableRequest(values) };
}
