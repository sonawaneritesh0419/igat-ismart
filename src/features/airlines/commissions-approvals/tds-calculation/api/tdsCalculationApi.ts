import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { TdsCalculationRequest } from "../types/tdsCalculation.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const tdsCalculationApi = {
  save: (body: TdsCalculationRequest): ApiRequest<TdsCalculationRequest> => ({ url: ENDPOINTS.airlinesTdsCalculation, method: "POST", body }),
};
