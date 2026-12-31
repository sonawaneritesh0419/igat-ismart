import { compactBody } from "@/shared/utils";
import type { TdsCalculationFormValues, TdsCalculationPayload, TdsCalculationRequest } from "../types/tdsCalculation.types";

// Form -> backend body: trims text and drops blank fields.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toTdsCalculationRequest(values: TdsCalculationFormValues): TdsCalculationRequest {
  return compactBody(values) as TdsCalculationRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareTdsCalculationPayload(values: TdsCalculationFormValues): TdsCalculationPayload {
  return { operation: "CREATE", data: toTdsCalculationRequest(values) };
}
