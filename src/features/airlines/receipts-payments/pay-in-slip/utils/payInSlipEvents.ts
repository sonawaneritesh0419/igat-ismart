import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { PayInSlipPayload, PayInSlipResponse } from "../types/payInSlip.types";

// Page events: Airlines > Receipts & payments > Pay-in slip
// Alert + console.log before each request, and the API-ready payload after success.
export const PAY_IN_SLIP_PAGE = "Airlines > Receipts & payments > Pay-in slip";

const logger = createPageLogger(PAY_IN_SLIP_PAGE, "Pay-in slip");

export const logPayInSlipEvent = logger.logEvent;
export const logPayInSlipPayload = (payload: PayInSlipPayload, response: PayInSlipResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
