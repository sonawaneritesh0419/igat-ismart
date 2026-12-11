import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { RefundAdviceToHoRequest } from "../types/refundAdviceToHo.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const refundAdviceToHoApi = {
  save: (body: RefundAdviceToHoRequest): ApiRequest<RefundAdviceToHoRequest> => ({ url: ENDPOINTS.airlinesRefundAdviceToHo, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesRefundAdviceToHoDetails, params }),
};
