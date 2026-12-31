import { compactBody } from "@/shared/utils";
import type { PsrDownloadFormValues, PsrDownloadPayload, PsrDownloadRequest } from "../types/psrDownload.types";

// Form -> backend body: trims text and drops blank fields.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toPsrDownloadRequest(values: PsrDownloadFormValues): PsrDownloadRequest {
  return compactBody(values) as PsrDownloadRequest;
}

// Complete API-ready payload (same data as the save request)
export function preparePsrDownloadPayload(values: PsrDownloadFormValues): PsrDownloadPayload {
  return { operation: "CREATE", data: toPsrDownloadRequest(values) };
}
