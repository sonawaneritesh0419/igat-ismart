import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { JournalVoucherPayload, JournalVoucherResponse } from "../types/journalVoucher.types";

// Page events: Airlines > Receipts & payments > Journal voucher
// Alert + console.log before each request, and the API-ready payload after success.
export const JOURNAL_VOUCHER_PAGE = "Airlines > Receipts & payments > Journal voucher";

const logger = createPageLogger(JOURNAL_VOUCHER_PAGE, "Journal voucher");

export const logJournalVoucherEvent = logger.logEvent;
export const logJournalVoucherPayload = (payload: JournalVoucherPayload, response: JournalVoucherResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
