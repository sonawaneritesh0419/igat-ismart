import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { PaymentOfCreditNotesPayload, PaymentOfCreditNotesResponse } from "../types/paymentOfCreditNotes.types";

// Page events: Airlines > Commissions & approvals > Payment of credit notes
// Alert + console.log before each request, and the API-ready payload after success.
export const PAYMENT_OF_CREDIT_NOTES_PAGE = "Airlines > Commissions & approvals > Payment of credit notes";

const logger = createPageLogger(PAYMENT_OF_CREDIT_NOTES_PAGE, "Payment of credit notes");

export const logPaymentOfCreditNotesEvent = logger.logEvent;
export const logPaymentOfCreditNotesPayload = (payload: PaymentOfCreditNotesPayload, response: PaymentOfCreditNotesResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
