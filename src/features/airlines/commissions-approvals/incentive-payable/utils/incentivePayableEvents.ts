import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { IncentivePayablePayload, IncentivePayableResponse } from "../types/incentivePayable.types";

// Page events: Airlines > Commissions & approvals > Incentive payable
// Alert + console.log before each request, and the API-ready payload after success.
export const INCENTIVE_PAYABLE_PAGE = "Airlines > Commissions & approvals > Incentive payable";

const logger = createPageLogger(INCENTIVE_PAYABLE_PAGE, "Incentive payable");

export const logIncentivePayableEvent = logger.logEvent;
export const logIncentivePayablePayload = (payload: IncentivePayablePayload, response: IncentivePayableResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
