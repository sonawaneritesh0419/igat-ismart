import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { IncentivePayableRequest } from "../types/incentivePayable.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const incentivePayableApi = {
  save: (body: IncentivePayableRequest): ApiRequest<IncentivePayableRequest> => ({ url: ENDPOINTS.airlinesIncentivePayable, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesIncentivePayableDetails, params }),
};
