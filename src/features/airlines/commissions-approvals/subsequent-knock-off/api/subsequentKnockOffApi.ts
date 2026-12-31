import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { SubsequentKnockOffRequest } from "../types/subsequentKnockOff.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const subsequentKnockOffApi = {
  save: (body: SubsequentKnockOffRequest): ApiRequest<SubsequentKnockOffRequest> => ({ url: ENDPOINTS.airlinesSubsequentKnockOff, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesSubsequentKnockOffDetails, params }),
};
