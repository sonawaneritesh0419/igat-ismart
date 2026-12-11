import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";

// Request chi vyakhya (doc section 9): paging, sort aani filters server var.
export const psrReportApi = {
  list: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesPsrReport, params }),
};

// Print / Excel file server banavto (ReportDownloadButtons)
export const psrReportDownloads = { print: ENDPOINTS.airlinesPsrReportPrint };
