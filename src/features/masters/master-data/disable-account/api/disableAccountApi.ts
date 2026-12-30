import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { DisableAccountRequest } from "../types/disableAccount.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const disableAccountApi = {
  save: (body: DisableAccountRequest): ApiRequest<DisableAccountRequest> => ({ url: ENDPOINTS.mastersDisableAccount, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.mastersDisableAccountDetails, params }),
};
