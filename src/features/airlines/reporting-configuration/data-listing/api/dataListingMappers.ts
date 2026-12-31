import type { QueryParams } from "@/shared/types";
import type { DataListingPayload } from "../types/dataListing.types";

// Show request (filters + page + sort) -> API-ready payload. Blank filters are not sent.
export function prepareDataListingPayload(params: QueryParams): DataListingPayload {
  const data: Record<string, unknown> = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== "" && value !== undefined && value !== null),
  );
  return { operation: "REPORT", data };
}
