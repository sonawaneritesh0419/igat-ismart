import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { GsaCalculationRequest } from "../types/gsaCalculation.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const gsaCalculationApi = {
  save: (body: GsaCalculationRequest): ApiRequest<GsaCalculationRequest> => ({ url: ENDPOINTS.airlinesGsaCalculation, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesGsaCalculationDetails, params }),
};
