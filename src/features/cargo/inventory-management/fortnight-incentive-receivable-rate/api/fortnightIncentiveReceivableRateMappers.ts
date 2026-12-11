import { compactBody } from "@/shared/utils";
import type { FortnightIncentiveReceivableRateFormValues, FortnightIncentiveReceivableRateRequest } from "../types/fortnightIncentiveReceivableRate.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toFortnightIncentiveReceivableRateRequest(values: FortnightIncentiveReceivableRateFormValues): FortnightIncentiveReceivableRateRequest {
  return compactBody(values) as FortnightIncentiveReceivableRateRequest;
}
