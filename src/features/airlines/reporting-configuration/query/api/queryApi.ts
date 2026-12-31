import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";

// Request descriptions only: paging, sort and filters are done on the server.
export const queryApi = {
  list: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesQuery, params }),
};
