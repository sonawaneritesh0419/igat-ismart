import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { McoCreditNotePayload, McoCreditNoteResponse } from "../types/mcoCreditNote.types";

// Page events: Airlines > Receipts & payments > MCO credit note
// Alert + console.log before each request, and the API-ready payload after success.
export const MCO_CREDIT_NOTE_PAGE = "Airlines > Receipts & payments > MCO credit note";

const logger = createPageLogger(MCO_CREDIT_NOTE_PAGE, "MCO credit note");

export const logMcoCreditNoteEvent = logger.logEvent;
export const logMcoCreditNotePayload = (payload: McoCreditNotePayload, response: McoCreditNoteResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
