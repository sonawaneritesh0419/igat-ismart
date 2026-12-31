import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { PsrFinalizationRequest } from "../types/psrFinalization.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const psrFinalizationApi = {
  save: (body: PsrFinalizationRequest): ApiRequest<PsrFinalizationRequest> => ({ url: ENDPOINTS.airlinesPsrFinalization, method: "POST", body }),
};
