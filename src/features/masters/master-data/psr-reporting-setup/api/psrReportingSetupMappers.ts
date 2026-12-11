import { compactBody } from "@/shared/utils";
import type { PsrReportingSetupFormValues, PsrReportingSetupRequest } from "../types/psrReportingSetup.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toPsrReportingSetupRequest(values: PsrReportingSetupFormValues): PsrReportingSetupRequest {
  return compactBody(values) as PsrReportingSetupRequest;
}
