import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { ChequeReturnRequest } from "../types/chequeReturn.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const chequeReturnApi = {
  save: (body: ChequeReturnRequest): ApiRequest<ChequeReturnRequest> => ({ url: ENDPOINTS.airlinesChequeReturn, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesChequeReturnDetails, params }),
};
