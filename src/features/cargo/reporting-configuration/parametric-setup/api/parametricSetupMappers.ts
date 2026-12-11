import { compactBody } from "@/shared/utils";
import type { ParametricSetupFormValues, ParametricSetupRequest } from "../types/parametricSetup.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toParametricSetupRequest(values: ParametricSetupFormValues): ParametricSetupRequest {
  return compactBody(values) as ParametricSetupRequest;
}
