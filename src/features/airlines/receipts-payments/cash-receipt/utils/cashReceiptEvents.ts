import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { CashReceiptPayload, CashReceiptResponse } from "../types/cashReceipt.types";

// Page events: Airlines > Receipts & payments > Cash receipt
// Alert + console.log before each request, and the API-ready payload after success.
export const CASH_RECEIPT_PAGE = "Airlines > Receipts & payments > Cash receipt";

const logger = createPageLogger(CASH_RECEIPT_PAGE, "Cash receipt");

export const logCashReceiptEvent = logger.logEvent;
export const logCashReceiptPayload = (payload: CashReceiptPayload, response: CashReceiptResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
