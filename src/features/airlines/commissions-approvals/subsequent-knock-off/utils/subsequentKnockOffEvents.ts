import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { SubsequentKnockOffPayload, SubsequentKnockOffResponse } from "../types/subsequentKnockOff.types";

// Page events: Airlines > Commissions & approvals > Subsequent knock off
// Alert + console.log before each request, and the API-ready payload after success.
export const SUBSEQUENT_KNOCK_OFF_PAGE = "Airlines > Commissions & approvals > Subsequent knock off";

const logger = createPageLogger(SUBSEQUENT_KNOCK_OFF_PAGE, "Subsequent knock off");

export const logSubsequentKnockOffEvent = logger.logEvent;
export const logSubsequentKnockOffPayload = (payload: SubsequentKnockOffPayload, response: SubsequentKnockOffResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
