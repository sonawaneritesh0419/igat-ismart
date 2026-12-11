import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { CargoRateTypesRequest } from "../types/cargoRateTypes.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const cargoRateTypesApi = {
  save: (body: CargoRateTypesRequest): ApiRequest<CargoRateTypesRequest> => ({ url: ENDPOINTS.mastersCargoRateTypes, method: "POST", body }),
};
