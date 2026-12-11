import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";

// Request chi vyakhya (doc section 9): paging, sort aani filters server var.
export const pisSummaryApi = {
  list: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesPisSummary, params }),
};

// Print / Excel file server banavto (ReportDownloadButtons)
export const pisSummaryDownloads = { print: ENDPOINTS.airlinesPisSummaryPrint };
