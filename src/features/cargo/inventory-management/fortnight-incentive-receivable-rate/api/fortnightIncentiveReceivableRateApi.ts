import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { FortnightIncentiveReceivableRateRequest } from "../types/fortnightIncentiveReceivableRate.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const fortnightIncentiveReceivableRateApi = {
  save: (body: FortnightIncentiveReceivableRateRequest): ApiRequest<FortnightIncentiveReceivableRateRequest> => ({ url: ENDPOINTS.cargoFortnightIncentiveReceivableRate, method: "POST", body }),
};
