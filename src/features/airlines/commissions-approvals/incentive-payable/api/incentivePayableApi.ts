import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { IncentivePayableRequest } from "../types/incentivePayable.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const incentivePayableApi = {
  save: (body: IncentivePayableRequest): ApiRequest<IncentivePayableRequest> => ({ url: ENDPOINTS.airlinesIncentivePayable, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesIncentivePayableDetails, params }),
};
