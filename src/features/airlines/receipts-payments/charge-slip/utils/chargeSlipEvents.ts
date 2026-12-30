import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { ChargeSlipPayload, ChargeSlipResponse } from "../types/chargeSlip.types";

// Page events: Airlines > Receipts & payments > Charge slip
// Alert + console.log before each request, and the API-ready payload after success.
export const CHARGE_SLIP_PAGE = "Airlines > Receipts & payments > Charge slip";

const logger = createPageLogger(CHARGE_SLIP_PAGE, "Charge slip");

export const logChargeSlipEvent = logger.logEvent;
export const logChargeSlipPayload = (payload: ChargeSlipPayload, response: ChargeSlipResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
