import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { PsrReportPayload } from "../types/psrReport.types";

// Page events: Airlines > Reporting & configuration > PSR report
// Alert + console.log before each request, and the API-ready payload after Show.
export const PSR_REPORT_PAGE = "Airlines > Reporting & configuration > PSR report";

const logger = createPageLogger(PSR_REPORT_PAGE, "PSR report");

export const logPsrReportEvent = logger.logEvent;
export const logPsrReportPayload = (payload: PsrReportPayload) => logger.logPayload(payload);
