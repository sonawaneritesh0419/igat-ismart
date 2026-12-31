import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { AdhocDealApprovalPayload, AdhocDealApprovalResponse } from "../types/adhocDealApproval.types";

// Page events: Airlines > Commissions & approvals > Adhoc deal approval
// Alert + console.log before each request, and the API-ready payload after success.
export const ADHOC_DEAL_APPROVAL_PAGE = "Airlines > Commissions & approvals > Adhoc deal approval";

const logger = createPageLogger(ADHOC_DEAL_APPROVAL_PAGE, "Adhoc deal approval");

export const logAdhocDealApprovalEvent = logger.logEvent;
export const logAdhocDealApprovalPayload = (payload: AdhocDealApprovalPayload, response: AdhocDealApprovalResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
