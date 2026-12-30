import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { ChargeSlipDeclinePayload, ChargeSlipDeclineResponse } from "../types/chargeSlipDecline.types";

// Page events: Airlines > Receipts & payments > Charge slip decline
// Alert + console.log before each request, and the API-ready payload after success.
export const CHARGE_SLIP_DECLINE_PAGE = "Airlines > Receipts & payments > Charge slip decline";

const logger = createPageLogger(CHARGE_SLIP_DECLINE_PAGE, "Charge slip decline");

export const logChargeSlipDeclineEvent = logger.logEvent;
export const logChargeSlipDeclinePayload = (payload: ChargeSlipDeclinePayload, response: ChargeSlipDeclineResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
