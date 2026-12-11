import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { CargoChargesCorrectionAdviceRequest } from "../types/cargoChargesCorrectionAdvice.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const cargoChargesCorrectionAdviceApi = {
  save: (body: CargoChargesCorrectionAdviceRequest): ApiRequest<CargoChargesCorrectionAdviceRequest> => ({ url: ENDPOINTS.cargoCargoChargesCorrectionAdvice, method: "POST", body }),
};
