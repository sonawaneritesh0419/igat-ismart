import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";

// Request descriptions only: paging, sort and filters are done on the server.
export const psrReportApi = {
  list: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesPsrReport, params }),
};

// The server builds the Print / Excel file (ReportDownloadButtons)
export const psrReportDownloads = { print: ENDPOINTS.airlinesPsrReportPrint };
