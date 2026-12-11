import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { ShortAndExcessRequest } from "../types/shortAndExcess.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const shortAndExcessApi = {
  save: (body: ShortAndExcessRequest): ApiRequest<ShortAndExcessRequest> => ({ url: ENDPOINTS.airlinesShortAndExcess, method: "POST", body }),
};
