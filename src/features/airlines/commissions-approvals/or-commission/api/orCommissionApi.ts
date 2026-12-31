import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { OrCommissionRequest } from "../types/orCommission.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const orCommissionApi = {
  save: (body: OrCommissionRequest): ApiRequest<OrCommissionRequest> => ({ url: ENDPOINTS.airlinesOrCommission, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesOrCommissionDetails, params }),
};
