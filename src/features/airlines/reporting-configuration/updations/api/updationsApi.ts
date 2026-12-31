import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { UpdationsRequest } from "../types/updations.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const updationsApi = {
  save: (body: UpdationsRequest): ApiRequest<UpdationsRequest> => ({ url: ENDPOINTS.airlinesUpdations, method: "POST", body }),
};
