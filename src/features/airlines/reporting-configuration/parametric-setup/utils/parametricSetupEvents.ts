import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { ParametricSetupPayload, ParametricSetupResponse } from "../types/parametricSetup.types";

// Page events: Airlines > Reporting & configuration > Parametric setup
// Alert + console.log before each request, and the API-ready payload after a successful save.
export const PARAMETRIC_SETUP_PAGE = "Airlines > Reporting & configuration > Parametric setup";

const logger = createPageLogger(PARAMETRIC_SETUP_PAGE, "Parametric setup");

export const logParametricSetupEvent = logger.logEvent;
export const logParametricSetupPayload = (payload: ParametricSetupPayload, response: ParametricSetupResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
