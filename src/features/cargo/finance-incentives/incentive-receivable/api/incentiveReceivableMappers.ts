import { compactBody } from "@/shared/utils";
import type { IncentiveReceivableFormValues, IncentiveReceivableRequest } from "../types/incentiveReceivable.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toIncentiveReceivableRequest(values: IncentiveReceivableFormValues): IncentiveReceivableRequest {
  return compactBody(values) as IncentiveReceivableRequest;
}
