import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { ChequeDishonourPayload, ChequeDishonourResponse } from "../types/chequeDishonour.types";

// Page events: Airlines > Receipts & payments > Cheque dishonour
// Alert + console.log before each request, and the API-ready payload after success.
export const CHEQUE_DISHONOUR_PAGE = "Airlines > Receipts & payments > Cheque dishonour";

const logger = createPageLogger(CHEQUE_DISHONOUR_PAGE, "Cheque dishonour");

export const logChequeDishonourEvent = logger.logEvent;
export const logChequeDishonourPayload = (payload: ChequeDishonourPayload, response: ChequeDishonourResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
