import type { QueryParams } from "@/shared/types";
import type { QueryPayload } from "../types/query.types";

// Show request (filters + page + sort) -> API-ready payload. Blank filters are not sent.
export function prepareQueryPayload(params: QueryParams): QueryPayload {
  const data: Record<string, unknown> = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== "" && value !== undefined && value !== null),
  );
  return { operation: "REPORT", data };
}
