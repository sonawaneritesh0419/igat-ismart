import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";

// Request descriptions only: paging, sort and filters are done on the server.
export const reprintApi = {
  list: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesReprint, params }),
};
