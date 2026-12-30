import type { QueryParams } from "@/shared/types";
import type { DailyCollectionReportPayload } from "../types/dailyCollectionReport.types";

// Show request (filters + page + sort) -> API-ready payload.
// "All users": the user filter is not sent.
export function prepareDailyCollectionReportPayload(params: QueryParams): DailyCollectionReportPayload {
  // Blank filters are not sent
  const data: Record<string, unknown> = Object.fromEntries(Object.entries(params).filter(([, value]) => value !== "" && value !== undefined && value !== null));
  if (data.allUsers === true || data.allUsers === "true") delete data.user;
  return { operation: "REPORT", data };
}
