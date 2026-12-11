import { compactBody } from "@/shared/utils";
import type { GsaCalculationFormValues, GsaCalculationRequest } from "../types/gsaCalculation.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toGsaCalculationRequest(values: GsaCalculationFormValues): GsaCalculationRequest {
  return compactBody(values) as GsaCalculationRequest;
}
