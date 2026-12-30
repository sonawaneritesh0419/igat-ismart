import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { ShortAndExcessRequest } from "../types/shortAndExcess.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const shortAndExcessApi = {
  save: (body: ShortAndExcessRequest): ApiRequest<ShortAndExcessRequest> => ({ url: ENDPOINTS.airlinesShortAndExcess, method: "POST", body }),
};
