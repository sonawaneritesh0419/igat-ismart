import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { PaidDueToCarrierRequest } from "../types/paidDueToCarrier.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const paidDueToCarrierApi = {
  save: (body: PaidDueToCarrierRequest): ApiRequest<PaidDueToCarrierRequest> => ({ url: ENDPOINTS.mastersPaidDueToCarrier, method: "POST", body }),
};
