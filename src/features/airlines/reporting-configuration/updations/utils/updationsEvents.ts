import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { UpdationsPayload, UpdationsResponse } from "../types/updations.types";

// Page events: Airlines > Reporting & configuration > Updations
// Alert + console.log before each request, and the API-ready payload after a successful save.
export const UPDATIONS_PAGE = "Airlines > Reporting & configuration > Updations";

const logger = createPageLogger(UPDATIONS_PAGE, "Updations");

export const logUpdationsEvent = logger.logEvent;
export const logUpdationsPayload = (payload: UpdationsPayload, response: UpdationsResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
