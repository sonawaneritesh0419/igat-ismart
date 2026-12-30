import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { PisSummaryPayload } from "../types/pisSummary.types";

// Page events: Airlines > Receipts & payments > PIS summary
// Alert + console.log before each request, and the API-ready payload after success.
export const PIS_SUMMARY_PAGE = "Airlines > Receipts & payments > PIS summary";

const logger = createPageLogger(PIS_SUMMARY_PAGE, "PIS summary");

export const logPisSummaryEvent = logger.logEvent;
export const logPisSummaryPayload = (payload: PisSummaryPayload) => logger.logPayload(payload);
