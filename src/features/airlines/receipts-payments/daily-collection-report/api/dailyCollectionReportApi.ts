import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";

// Request descriptions only: paging, sort and filters are done on the server.
export const dailyCollectionReportApi = {
  list: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesDailyCollectionReport, params }),
};

// The server builds the Print / Excel file (ReportDownloadButtons)
export const dailyCollectionReportDownloads = { print: ENDPOINTS.airlinesDailyCollectionReportPrint };
