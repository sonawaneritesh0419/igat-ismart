import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { DisableAccountRequest } from "../types/disableAccount.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const disableAccountApi = {
  save: (body: DisableAccountRequest): ApiRequest<DisableAccountRequest> => ({ url: ENDPOINTS.mastersDisableAccount, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.mastersDisableAccountDetails, params }),
};
