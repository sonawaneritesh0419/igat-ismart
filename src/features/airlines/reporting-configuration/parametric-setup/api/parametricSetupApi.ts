import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { ParametricSetupRequest } from "../types/parametricSetup.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const parametricSetupApi = {
  save: (body: ParametricSetupRequest): ApiRequest<ParametricSetupRequest> => ({ url: ENDPOINTS.airlinesParametricSetup, method: "POST", body }),
};
