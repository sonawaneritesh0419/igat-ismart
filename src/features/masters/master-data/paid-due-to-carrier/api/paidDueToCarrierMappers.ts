import { compactBody } from "@/shared/utils";
import type { PaidDueToCarrierFormValues, PaidDueToCarrierRequest } from "../types/paidDueToCarrier.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toPaidDueToCarrierRequest(values: PaidDueToCarrierFormValues): PaidDueToCarrierRequest {
  return compactBody(values) as PaidDueToCarrierRequest;
}
