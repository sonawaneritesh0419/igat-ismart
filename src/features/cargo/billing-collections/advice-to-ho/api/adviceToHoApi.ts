import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { AdviceToHoRequest } from "../types/adviceToHo.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const adviceToHoApi = {
  save: (body: AdviceToHoRequest): ApiRequest<AdviceToHoRequest> => ({ url: ENDPOINTS.cargoAdviceToHo, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.cargoAdviceToHoDetails, params }),
};
