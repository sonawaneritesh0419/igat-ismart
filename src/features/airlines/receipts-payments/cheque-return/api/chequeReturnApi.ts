import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { ChequeReturnRequest } from "../types/chequeReturn.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const chequeReturnApi = {
  save: (body: ChequeReturnRequest): ApiRequest<ChequeReturnRequest> => ({ url: ENDPOINTS.airlinesChequeReturn, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesChequeReturnDetails, params }),
};
