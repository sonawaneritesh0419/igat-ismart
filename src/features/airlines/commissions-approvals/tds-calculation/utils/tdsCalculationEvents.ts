import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { TdsCalculationPayload, TdsCalculationResponse } from "../types/tdsCalculation.types";

// Page events: Airlines > Commissions & approvals > TDS calculation
// Alert + console.log before each request, and the API-ready payload after success.
export const TDS_CALCULATION_PAGE = "Airlines > Commissions & approvals > TDS calculation";

const logger = createPageLogger(TDS_CALCULATION_PAGE, "TDS calculation");

export const logTdsCalculationEvent = logger.logEvent;
export const logTdsCalculationPayload = (payload: TdsCalculationPayload, response: TdsCalculationResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
