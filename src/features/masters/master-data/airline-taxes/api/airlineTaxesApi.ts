import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { AirlineTaxesRequest } from "../types/airlineTaxes.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const airlineTaxesApi = {
  save: (body: AirlineTaxesRequest): ApiRequest<AirlineTaxesRequest> => ({ url: ENDPOINTS.mastersAirlineTaxes, method: "POST", body }),
};
