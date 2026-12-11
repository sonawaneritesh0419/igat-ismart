import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { CsrToAirlinesRequest } from "../types/csrToAirlines.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const csrToAirlinesApi = {
  save: (body: CsrToAirlinesRequest): ApiRequest<CsrToAirlinesRequest> => ({ url: ENDPOINTS.cargoCsrToAirlines, method: "POST", body }),
};
