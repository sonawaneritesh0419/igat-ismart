import { compactBody } from "@/shared/utils";
import type { CashPaymentFormValues, CashPaymentPayload, CashPaymentRequest } from "../types/cashPayment.types";

// Form -> backend body: trims text and drops blank fields. Checkboxes are kept as true / false.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toCashPaymentRequest(values: CashPaymentFormValues): CashPaymentRequest {
  return compactBody(values) as CashPaymentRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareCashPaymentPayload(values: CashPaymentFormValues): CashPaymentPayload {
  return { operation: "CREATE", data: toCashPaymentRequest(values) };
}
