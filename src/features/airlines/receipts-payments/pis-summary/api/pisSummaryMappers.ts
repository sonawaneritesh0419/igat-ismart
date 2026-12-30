import type { QueryParams } from "@/shared/types";
import type { PisSummaryPayload } from "../types/pisSummary.types";

// Show request (filters + page + sort) -> API-ready payload.
// "All location": the location filter is not sent.
export function preparePisSummaryPayload(params: QueryParams): PisSummaryPayload {
  // Blank filters are not sent
  const data: Record<string, unknown> = Object.fromEntries(Object.entries(params).filter(([, value]) => value !== "" && value !== undefined && value !== null));
  if (data.allLocations === true || data.allLocations === "true") delete data.location;
  return { operation: "REPORT", data };
}
