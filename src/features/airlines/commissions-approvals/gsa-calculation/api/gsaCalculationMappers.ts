import { compactBody } from "@/shared/utils";
import type { GsaCalculationFormValues, GsaCalculationPayload, GsaCalculationRequest } from "../types/gsaCalculation.types";

// Form -> backend body: trims text and drops blank fields.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toGsaCalculationRequest(values: GsaCalculationFormValues): GsaCalculationRequest {
  return compactBody(values) as GsaCalculationRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareGsaCalculationPayload(values: GsaCalculationFormValues): GsaCalculationPayload {
  return { operation: "CREATE", data: toGsaCalculationRequest(values) };
}
