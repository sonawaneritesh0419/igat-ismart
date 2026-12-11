import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { StockTransferToIataAgentRequest } from "../types/stockTransferToIataAgent.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const stockTransferToIataAgentApi = {
  save: (body: StockTransferToIataAgentRequest): ApiRequest<StockTransferToIataAgentRequest> => ({ url: ENDPOINTS.cargoStockTransferToIataAgent, method: "POST", body }),
};
