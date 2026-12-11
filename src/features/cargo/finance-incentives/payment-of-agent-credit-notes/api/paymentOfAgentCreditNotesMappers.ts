import { compactBody } from "@/shared/utils";
import type { PaymentOfAgentCreditNotesFormValues, PaymentOfAgentCreditNotesRequest } from "../types/paymentOfAgentCreditNotes.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toPaymentOfAgentCreditNotesRequest(values: PaymentOfAgentCreditNotesFormValues, items: string[] = []): PaymentOfAgentCreditNotesRequest {
  return { ...(compactBody(values, []) as PaymentOfAgentCreditNotesRequest), items };
}
