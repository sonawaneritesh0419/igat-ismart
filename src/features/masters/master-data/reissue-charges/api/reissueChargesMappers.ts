import { compactBody } from "@/shared/utils";
import type { ReissueChargesFormValues, ReissueChargesRequest } from "../types/reissueCharges.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toReissueChargesRequest(values: ReissueChargesFormValues): ReissueChargesRequest {
  return compactBody(values) as ReissueChargesRequest;
}
