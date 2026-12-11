import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { ChargeSlipDeclineRequest } from "../types/chargeSlipDecline.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const chargeSlipDeclineApi = {
  save: (body: ChargeSlipDeclineRequest): ApiRequest<ChargeSlipDeclineRequest> => ({ url: ENDPOINTS.airlinesChargeSlipDecline, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesChargeSlipDeclineDetails, params }),
};
