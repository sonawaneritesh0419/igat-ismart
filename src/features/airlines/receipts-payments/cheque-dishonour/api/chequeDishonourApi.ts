import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { ChequeDishonourRequest } from "../types/chequeDishonour.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const chequeDishonourApi = {
  save: (body: ChequeDishonourRequest): ApiRequest<ChequeDishonourRequest> => ({ url: ENDPOINTS.airlinesChequeDishonour, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesChequeDishonourDetails, params }),
};
