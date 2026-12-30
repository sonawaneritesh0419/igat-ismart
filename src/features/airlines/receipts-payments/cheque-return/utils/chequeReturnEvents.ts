import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { ChequeReturnPayload, ChequeReturnResponse } from "../types/chequeReturn.types";

// Page events: Airlines > Receipts & payments > Cheque return
// Alert + console.log before each request, and the API-ready payload after success.
export const CHEQUE_RETURN_PAGE = "Airlines > Receipts & payments > Cheque return";

const logger = createPageLogger(CHEQUE_RETURN_PAGE, "Cheque return");

export const logChequeReturnEvent = logger.logEvent;
export const logChequeReturnPayload = (payload: ChequeReturnPayload, response: ChequeReturnResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
