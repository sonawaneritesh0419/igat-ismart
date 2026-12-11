import { compactBody } from "@/shared/utils";
import type { PayInSlipFormValues, PayInSlipRequest } from "../types/payInSlip.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toPayInSlipRequest(values: PayInSlipFormValues): PayInSlipRequest {
  return compactBody(values) as PayInSlipRequest;
}
