import { compactBody } from "@/shared/utils";
import type { StockTransferToIataAgentFormValues, StockTransferToIataAgentRequest } from "../types/stockTransferToIataAgent.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toStockTransferToIataAgentRequest(values: StockTransferToIataAgentFormValues): StockTransferToIataAgentRequest {
  return compactBody(values) as StockTransferToIataAgentRequest;
}
