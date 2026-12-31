import { compactBody } from "@/shared/utils";
import type { PsrFinalizationFormValues, PsrFinalizationPayload, PsrFinalizationRequest } from "../types/psrFinalization.types";

// Form -> backend body: trims text and drops blank fields.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toPsrFinalizationRequest(values: PsrFinalizationFormValues): PsrFinalizationRequest {
  return compactBody(values) as PsrFinalizationRequest;
}

// Complete API-ready payload (same data as the save request)
export function preparePsrFinalizationPayload(values: PsrFinalizationFormValues): PsrFinalizationPayload {
  return { operation: "CREATE", data: toPsrFinalizationRequest(values) };
}
