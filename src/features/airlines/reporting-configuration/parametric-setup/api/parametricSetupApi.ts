import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { ParametricSetupRequest } from "../types/parametricSetup.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const parametricSetupApi = {
  save: (body: ParametricSetupRequest): ApiRequest<ParametricSetupRequest> => ({ url: ENDPOINTS.airlinesParametricSetup, method: "POST", body }),
};
