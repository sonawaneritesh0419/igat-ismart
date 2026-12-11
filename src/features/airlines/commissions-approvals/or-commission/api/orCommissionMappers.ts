import { compactBody } from "@/shared/utils";
import type { OrCommissionFormValues, OrCommissionRequest } from "../types/orCommission.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toOrCommissionRequest(values: OrCommissionFormValues): OrCommissionRequest {
  return compactBody(values) as OrCommissionRequest;
}
