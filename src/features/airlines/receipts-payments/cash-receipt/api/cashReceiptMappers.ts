import { compactBody } from "@/shared/utils";
import type { CashReceiptFormValues, CashReceiptPayload, CashReceiptRequest } from "../types/cashReceipt.types";

// Form -> backend body: trims text and drops blank fields. Checkboxes are kept as true / false.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toCashReceiptRequest(values: CashReceiptFormValues): CashReceiptRequest {
  return compactBody(values) as CashReceiptRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareCashReceiptPayload(values: CashReceiptFormValues): CashReceiptPayload {
  return { operation: "CREATE", data: toCashReceiptRequest(values) };
}
