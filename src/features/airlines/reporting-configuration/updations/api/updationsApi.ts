import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { UpdationsRequest } from "../types/updations.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const updationsApi = {
  save: (body: UpdationsRequest): ApiRequest<UpdationsRequest> => ({ url: ENDPOINTS.airlinesUpdations, method: "POST", body }),
};
