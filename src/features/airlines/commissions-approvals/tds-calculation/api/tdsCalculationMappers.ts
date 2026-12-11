import { compactBody } from "@/shared/utils";
import type { TdsCalculationFormValues, TdsCalculationRequest } from "../types/tdsCalculation.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toTdsCalculationRequest(values: TdsCalculationFormValues): TdsCalculationRequest {
  return compactBody(values) as TdsCalculationRequest;
}
