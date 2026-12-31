import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { ReprintPayload } from "../types/reprint.types";

// Page events: Airlines > Reporting & configuration > Reprint
// Alert + console.log before each request, and the API-ready payload after Show.
export const REPRINT_PAGE = "Airlines > Reporting & configuration > Reprint";

const logger = createPageLogger(REPRINT_PAGE, "Reprint");

export const logReprintEvent = logger.logEvent;
export const logReprintPayload = (payload: ReprintPayload) => logger.logPayload(payload);
