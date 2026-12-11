import { compactBody } from "@/shared/utils";
import type { PaymentOfCreditNotesFormValues, PaymentOfCreditNotesRequest } from "../types/paymentOfCreditNotes.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toPaymentOfCreditNotesRequest(values: PaymentOfCreditNotesFormValues, items: string[] = []): PaymentOfCreditNotesRequest {
  return { ...(compactBody(values, []) as PaymentOfCreditNotesRequest), items };
}
