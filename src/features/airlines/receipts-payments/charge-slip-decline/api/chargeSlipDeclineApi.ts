import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { ChargeSlipDeclineRequest } from "../types/chargeSlipDecline.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const chargeSlipDeclineApi = {
  save: (body: ChargeSlipDeclineRequest): ApiRequest<ChargeSlipDeclineRequest> => ({ url: ENDPOINTS.airlinesChargeSlipDecline, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesChargeSlipDeclineDetails, params }),
};
