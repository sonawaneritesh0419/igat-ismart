import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { PsrDownloadPayload, PsrDownloadResponse } from "../types/psrDownload.types";

// Page events: Airlines > Reporting & configuration > PSR download
// Alert + console.log before each request, and the API-ready payload after a successful save.
export const PSR_DOWNLOAD_PAGE = "Airlines > Reporting & configuration > PSR download";

const logger = createPageLogger(PSR_DOWNLOAD_PAGE, "PSR download");

export const logPsrDownloadEvent = logger.logEvent;
export const logPsrDownloadPayload = (payload: PsrDownloadPayload, response: PsrDownloadResponse) =>
  logger.logPayload(payload, response?.documentNumber ?? "");
