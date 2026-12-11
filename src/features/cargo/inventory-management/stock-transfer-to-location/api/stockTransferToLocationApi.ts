import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { StockTransferToLocationRequest } from "../types/stockTransferToLocation.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const stockTransferToLocationApi = {
  save: (body: StockTransferToLocationRequest): ApiRequest<StockTransferToLocationRequest> => ({ url: ENDPOINTS.cargoStockTransferToLocation, method: "POST", body }),
};
