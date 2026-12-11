import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { SunCodesRequest } from "../types/sunCodes.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const sunCodesApi = {
  save: (body: SunCodesRequest): ApiRequest<SunCodesRequest> => ({ url: ENDPOINTS.mastersSunCodes, method: "POST", body }),
};
