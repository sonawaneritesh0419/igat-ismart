import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { OrCommissionRequest } from "../types/orCommission.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const orCommissionApi = {
  save: (body: OrCommissionRequest): ApiRequest<OrCommissionRequest> => ({ url: ENDPOINTS.airlinesOrCommission, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesOrCommissionDetails, params }),
};
