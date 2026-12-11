import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { StockSurrenderToAirlineRequest } from "../types/stockSurrenderToAirline.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const stockSurrenderToAirlineApi = {
  save: (body: StockSurrenderToAirlineRequest): ApiRequest<StockSurrenderToAirlineRequest> => ({ url: ENDPOINTS.cargoStockSurrenderToAirline, method: "POST", body }),
};
