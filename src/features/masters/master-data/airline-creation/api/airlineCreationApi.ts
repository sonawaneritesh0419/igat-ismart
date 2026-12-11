import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { AirlineCreationRequest } from "../types/airlineCreation.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const airlineCreationApi = {
  save: (body: AirlineCreationRequest): ApiRequest<AirlineCreationRequest> => ({ url: ENDPOINTS.mastersAirlineCreation, method: "POST", body }),
};
