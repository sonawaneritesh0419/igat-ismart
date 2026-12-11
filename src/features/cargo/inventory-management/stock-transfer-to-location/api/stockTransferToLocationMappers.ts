import { compactBody } from "@/shared/utils";
import type { StockTransferToLocationFormValues, StockTransferToLocationRequest } from "../types/stockTransferToLocation.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toStockTransferToLocationRequest(values: StockTransferToLocationFormValues): StockTransferToLocationRequest {
  return compactBody(values) as StockTransferToLocationRequest;
}
