import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { ReissueChargesRequest } from "../types/reissueCharges.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const reissueChargesApi = {
  save: (body: ReissueChargesRequest): ApiRequest<ReissueChargesRequest> => ({ url: ENDPOINTS.mastersReissueCharges, method: "POST", body }),
};
