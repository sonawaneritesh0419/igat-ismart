import { compactBody } from "@/shared/utils";
import type { PsrFinalizationFormValues, PsrFinalizationRequest } from "../types/psrFinalization.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toPsrFinalizationRequest(values: PsrFinalizationFormValues): PsrFinalizationRequest {
  return compactBody(values) as PsrFinalizationRequest;
}
