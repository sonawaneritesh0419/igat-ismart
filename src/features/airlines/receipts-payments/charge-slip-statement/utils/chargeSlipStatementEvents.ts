import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { ChargeSlipStatementPayload, ChargeSlipStatementResponse } from "../types/chargeSlipStatement.types";

// Page events: Airlines > Receipts & payments > Charge slip statement
// Alert + console.log before each request, and the API-ready payload after success.
export const CHARGE_SLIP_STATEMENT_PAGE = "Airlines > Receipts & payments > Charge slip statement";

const logger = createPageLogger(CHARGE_SLIP_STATEMENT_PAGE, "Charge slip statement");

export const logChargeSlipStatementEvent = logger.logEvent;
export const logChargeSlipStatementPayload = (payload: ChargeSlipStatementPayload, response: ChargeSlipStatementResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
