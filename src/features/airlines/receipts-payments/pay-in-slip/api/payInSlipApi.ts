import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { PayInSlipRequest } from "../types/payInSlip.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const payInSlipApi = {
  save: (body: PayInSlipRequest): ApiRequest<PayInSlipRequest> => ({ url: ENDPOINTS.airlinesPayInSlip, method: "POST", body }),
};
