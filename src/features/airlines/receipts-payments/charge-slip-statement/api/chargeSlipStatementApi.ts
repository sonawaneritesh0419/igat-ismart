import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { ChargeSlipStatementRequest } from "../types/chargeSlipStatement.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const chargeSlipStatementApi = {
  save: (body: ChargeSlipStatementRequest): ApiRequest<ChargeSlipStatementRequest> => ({ url: ENDPOINTS.airlinesChargeSlipStatement, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesChargeSlipStatementDetails, params }),
};
