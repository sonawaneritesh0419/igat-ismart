import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { PsrFinalizationPayload, PsrFinalizationResponse } from "../types/psrFinalization.types";

// Page events: Airlines > Commissions & approvals > PSR finalization
// Alert + console.log before each request, and the API-ready payload after success.
export const PSR_FINALIZATION_PAGE = "Airlines > Commissions & approvals > PSR finalization";

const logger = createPageLogger(PSR_FINALIZATION_PAGE, "PSR finalization");

export const logPsrFinalizationEvent = logger.logEvent;
export const logPsrFinalizationPayload = (payload: PsrFinalizationPayload, response: PsrFinalizationResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
