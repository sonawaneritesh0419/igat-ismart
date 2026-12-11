import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { ChargeSlipRequest } from "../types/chargeSlip.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const chargeSlipApi = {
  save: (body: ChargeSlipRequest): ApiRequest<ChargeSlipRequest> => ({ url: ENDPOINTS.airlinesChargeSlip, method: "POST", body }),
};
