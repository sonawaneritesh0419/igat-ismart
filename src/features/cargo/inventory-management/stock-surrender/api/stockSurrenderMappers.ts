import { compactBody } from "@/shared/utils";
import type { StockSurrenderFormValues, StockSurrenderRequest } from "../types/stockSurrender.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toStockSurrenderRequest(values: StockSurrenderFormValues): StockSurrenderRequest {
  return compactBody(values) as StockSurrenderRequest;
}
