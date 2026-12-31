import type { QueryParams } from "@/shared/types";
import type { PsrReportPayload } from "../types/psrReport.types";

// Show request (filters + page + sort) -> API-ready payload. Blank filters are not sent.
export function preparePsrReportPayload(params: QueryParams): PsrReportPayload {
  const data: Record<string, unknown> = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== "" && value !== undefined && value !== null),
  );
  return { operation: "REPORT", data };
}
