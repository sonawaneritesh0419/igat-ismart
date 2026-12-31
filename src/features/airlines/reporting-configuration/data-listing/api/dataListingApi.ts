import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";

// Request descriptions only: paging, sort and filters are done on the server.
export const dataListingApi = {
  list: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesDataListing, params }),
};

// The server builds the Print / Excel file (ReportDownloadButtons)
export const dataListingDownloads = { excel: ENDPOINTS.airlinesDataListingExcel };
