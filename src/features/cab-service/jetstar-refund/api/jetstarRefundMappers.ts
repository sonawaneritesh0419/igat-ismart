import { compactBody } from "@/shared/utils";
import type { JetstarRefundFormValues, JetstarRefundRequest } from "../types/jetstarRefund.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toJetstarRefundRequest(values: JetstarRefundFormValues): JetstarRefundRequest {
  return compactBody(values, ["voucherNumber", "total"]) as JetstarRefundRequest;
}
