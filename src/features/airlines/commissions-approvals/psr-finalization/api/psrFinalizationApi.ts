import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { PsrFinalizationRequest } from "../types/psrFinalization.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const psrFinalizationApi = {
  save: (body: PsrFinalizationRequest): ApiRequest<PsrFinalizationRequest> => ({ url: ENDPOINTS.airlinesPsrFinalization, method: "POST", body }),
};
