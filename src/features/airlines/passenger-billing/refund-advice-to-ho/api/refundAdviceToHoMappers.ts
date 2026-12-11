import { compactBody } from "@/shared/utils";
import type { RefundAdviceToHoFormValues, RefundAdviceToHoRequest } from "../types/refundAdviceToHo.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toRefundAdviceToHoRequest(values: RefundAdviceToHoFormValues, items: string[] = []): RefundAdviceToHoRequest {
  return { ...(compactBody(values, []) as RefundAdviceToHoRequest), items };
}
