import { compactBody } from "@/shared/utils";
import type { IncentivePayableFormValues, IncentivePayableRequest } from "../types/incentivePayable.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toIncentivePayableRequest(values: IncentivePayableFormValues): IncentivePayableRequest {
  return compactBody(values) as IncentivePayableRequest;
}
