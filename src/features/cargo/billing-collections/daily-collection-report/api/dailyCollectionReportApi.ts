import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";

// Request chi vyakhya (doc section 9): paging, sort aani filters server var.
export const dailyCollectionReportApi = {
  list: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.cargoDailyCollectionReport, params }),
};

// Print / Excel file server banavto (ReportDownloadButtons)
export const dailyCollectionReportDownloads = { print: ENDPOINTS.cargoDailyCollectionReportPrint };
