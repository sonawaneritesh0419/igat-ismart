import { compactBody } from "@/shared/utils";
import type { RefundCreditNoteFormValues, RefundCreditNoteRequest } from "../types/refundCreditNote.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toRefundCreditNoteRequest(values: RefundCreditNoteFormValues): RefundCreditNoteRequest {
  return compactBody(values, ["creditNoteNumber", "netRefund"]) as RefundCreditNoteRequest;
}
