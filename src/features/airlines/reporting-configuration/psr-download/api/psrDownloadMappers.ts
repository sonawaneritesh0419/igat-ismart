import { compactBody } from "@/shared/utils";
import type { PsrDownloadFormValues, PsrDownloadRequest } from "../types/psrDownload.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toPsrDownloadRequest(values: PsrDownloadFormValues): PsrDownloadRequest {
  return compactBody(values) as PsrDownloadRequest;
}
