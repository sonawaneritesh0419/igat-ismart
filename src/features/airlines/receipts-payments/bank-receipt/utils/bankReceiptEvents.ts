import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { BankReceiptPayload, BankReceiptResponse } from "../types/bankReceipt.types";

// Page events: Airlines > Receipts & payments > Bank receipt
// Alert + console.log before each request, and the API-ready payload after success.
export const BANK_RECEIPT_PAGE = "Airlines > Receipts & payments > Bank receipt";

const logger = createPageLogger(BANK_RECEIPT_PAGE, "Bank receipt");

export const logBankReceiptEvent = logger.logEvent;
export const logBankReceiptPayload = (payload: BankReceiptPayload, response: BankReceiptResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
