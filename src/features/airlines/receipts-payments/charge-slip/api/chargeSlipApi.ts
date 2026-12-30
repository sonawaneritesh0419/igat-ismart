import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { ChargeSlipRequest } from "../types/chargeSlip.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const chargeSlipApi = {
  save: (body: ChargeSlipRequest): ApiRequest<ChargeSlipRequest> => ({ url: ENDPOINTS.airlinesChargeSlip, method: "POST", body }),
};
