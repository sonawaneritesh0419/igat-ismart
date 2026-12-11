import { compactBody } from "@/shared/utils";
import type { StockSurrenderToAirlineFormValues, StockSurrenderToAirlineRequest } from "../types/stockSurrenderToAirline.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toStockSurrenderToAirlineRequest(values: StockSurrenderToAirlineFormValues): StockSurrenderToAirlineRequest {
  return compactBody(values) as StockSurrenderToAirlineRequest;
}
