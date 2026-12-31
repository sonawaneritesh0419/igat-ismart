import { compactBody } from "@/shared/utils";
import type { PaymentOfCreditNotesFormValues, PaymentOfCreditNotesPayload, PaymentOfCreditNotesRequest } from "../types/paymentOfCreditNotes.types";

// Form -> backend body: trims text and drops blank fields and adds the tagged row ids.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toPaymentOfCreditNotesRequest(values: PaymentOfCreditNotesFormValues, items: string[] = []): PaymentOfCreditNotesRequest {
  const body = compactBody(values) as PaymentOfCreditNotesRequest;
  if (items.length) body.items = items;
  return body;
}

// Complete API-ready payload (same data as the save request)
export function preparePaymentOfCreditNotesPayload(values: PaymentOfCreditNotesFormValues, items: string[] = []): PaymentOfCreditNotesPayload {
  return { operation: "CREATE", data: toPaymentOfCreditNotesRequest(values, items) };
}
