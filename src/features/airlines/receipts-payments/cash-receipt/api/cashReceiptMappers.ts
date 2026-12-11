import { compactBody } from "@/shared/utils";
import type { CashReceiptFormValues, CashReceiptRequest } from "../types/cashReceipt.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toCashReceiptRequest(values: CashReceiptFormValues): CashReceiptRequest {
  return compactBody(values, ["voucherNumber"]) as CashReceiptRequest;
}
