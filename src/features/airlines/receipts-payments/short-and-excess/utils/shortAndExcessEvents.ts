import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { ShortAndExcessPayload, ShortAndExcessResponse } from "../types/shortAndExcess.types";

// Page events: Airlines > Receipts & payments > Short and excess
// Alert + console.log before each request, and the API-ready payload after success.
export const SHORT_AND_EXCESS_PAGE = "Airlines > Receipts & payments > Short and excess";

const logger = createPageLogger(SHORT_AND_EXCESS_PAGE, "Short and excess");

export const logShortAndExcessEvent = logger.logEvent;
export const logShortAndExcessPayload = (payload: ShortAndExcessPayload, response: ShortAndExcessResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
