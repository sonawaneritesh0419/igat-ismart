import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { DailyCollectionReportPayload } from "../types/dailyCollectionReport.types";

// Page events: Airlines > Receipts & payments > Daily collection report
// Alert + console.log before each request, and the API-ready payload after success.
export const DAILY_COLLECTION_REPORT_PAGE = "Airlines > Receipts & payments > Daily collection report";

const logger = createPageLogger(DAILY_COLLECTION_REPORT_PAGE, "Daily collection report");

export const logDailyCollectionReportEvent = logger.logEvent;
export const logDailyCollectionReportPayload = (payload: DailyCollectionReportPayload) => logger.logPayload(payload);
