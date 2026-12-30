import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { CashPaymentPayload, CashPaymentResponse } from "../types/cashPayment.types";

// Page events: Airlines > Receipts & payments > Cash payment
// Alert + console.log before each request, and the API-ready payload after success.
export const CASH_PAYMENT_PAGE = "Airlines > Receipts & payments > Cash payment";

const logger = createPageLogger(CASH_PAYMENT_PAGE, "Cash payment");

export const logCashPaymentEvent = logger.logEvent;
export const logCashPaymentPayload = (payload: CashPaymentPayload, response: CashPaymentResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
