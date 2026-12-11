import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";

// Request chi vyakhya (doc section 9): paging, sort aani filters server var.
export const reprintApi = {
  list: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesReprint, params }),
};
