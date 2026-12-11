import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { TdsCalculationRequest } from "../types/tdsCalculation.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const tdsCalculationApi = {
  save: (body: TdsCalculationRequest): ApiRequest<TdsCalculationRequest> => ({ url: ENDPOINTS.airlinesTdsCalculation, method: "POST", body }),
};
