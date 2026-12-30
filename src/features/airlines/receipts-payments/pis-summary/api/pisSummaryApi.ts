import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";

// Request descriptions only: paging, sort and filters are done on the server.
export const pisSummaryApi = {
  list: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesPisSummary, params }),
};

// The server builds the Print / Excel file (ReportDownloadButtons)
export const pisSummaryDownloads = { print: ENDPOINTS.airlinesPisSummaryPrint };
