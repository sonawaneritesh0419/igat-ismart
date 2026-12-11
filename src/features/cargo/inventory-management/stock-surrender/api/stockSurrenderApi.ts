import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { StockSurrenderRequest } from "../types/stockSurrender.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const stockSurrenderApi = {
  save: (body: StockSurrenderRequest): ApiRequest<StockSurrenderRequest> => ({ url: ENDPOINTS.cargoStockSurrender, method: "POST", body }),
};
