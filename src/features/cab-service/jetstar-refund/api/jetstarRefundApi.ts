import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { JetstarRefundRequest } from "../types/jetstarRefund.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const jetstarRefundApi = {
  save: (body: JetstarRefundRequest): ApiRequest<JetstarRefundRequest> => ({ url: ENDPOINTS.cabServiceJetstarRefund, method: "POST", body }),
};
