import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { IncentiveReceivableRequest } from "../types/incentiveReceivable.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const incentiveReceivableApi = {
  save: (body: IncentiveReceivableRequest): ApiRequest<IncentiveReceivableRequest> => ({ url: ENDPOINTS.cargoIncentiveReceivable, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.cargoIncentiveReceivableDetails, params }),
  generateCreditNotes: (body: IncentiveReceivableRequest): ApiRequest<IncentiveReceivableRequest> => ({ url: ENDPOINTS.cargoIncentiveReceivableCreditNotes, method: "POST", body }),
};
