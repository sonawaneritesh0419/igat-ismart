import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { PayInSlipRequest } from "../types/payInSlip.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const payInSlipApi = {
  save: (body: PayInSlipRequest): ApiRequest<PayInSlipRequest> => ({ url: ENDPOINTS.airlinesPayInSlip, method: "POST", body }),
};
