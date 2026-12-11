import { compactBody } from "@/shared/utils";
import type { CashPaymentFormValues, CashPaymentRequest } from "../types/cashPayment.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toCashPaymentRequest(values: CashPaymentFormValues): CashPaymentRequest {
  return compactBody(values, ["voucherNumber"]) as CashPaymentRequest;
}
