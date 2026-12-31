import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { OrCommissionPayload, OrCommissionResponse } from "../types/orCommission.types";

// Page events: Airlines > Commissions & approvals > OR commission
// Alert + console.log before each request, and the API-ready payload after success.
export const OR_COMMISSION_PAGE = "Airlines > Commissions & approvals > OR commission";

const logger = createPageLogger(OR_COMMISSION_PAGE, "OR commission");

export const logOrCommissionEvent = logger.logEvent;
export const logOrCommissionPayload = (payload: OrCommissionPayload, response: OrCommissionResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
