import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { GsaCalculationPayload, GsaCalculationResponse } from "../types/gsaCalculation.types";

// Page events: Airlines > Commissions & approvals > GSA calculation
// Alert + console.log before each request, and the API-ready payload after success.
export const GSA_CALCULATION_PAGE = "Airlines > Commissions & approvals > GSA calculation";

const logger = createPageLogger(GSA_CALCULATION_PAGE, "GSA calculation");

export const logGsaCalculationEvent = logger.logEvent;
export const logGsaCalculationPayload = (payload: GsaCalculationPayload, response: GsaCalculationResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
