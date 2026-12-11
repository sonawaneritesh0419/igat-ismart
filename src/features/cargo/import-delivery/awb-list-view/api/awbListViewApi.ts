import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";

// Request chi vyakhya (doc section 9): paging, sort aani filters server var.
export const awbListViewApi = {
  list: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.cargoAwbListView, params }),
};
