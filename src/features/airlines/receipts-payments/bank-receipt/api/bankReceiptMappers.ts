import { compactBody } from "@/shared/utils";
import type { BankReceiptFormValues, BankReceiptPayload, BankReceiptRequest } from "../types/bankReceipt.types";

// Form -> backend body: trims text and drops blank fields. Checkboxes are kept as true / false.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toBankReceiptRequest(values: BankReceiptFormValues): BankReceiptRequest {
  return compactBody(values) as BankReceiptRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareBankReceiptPayload(values: BankReceiptFormValues): BankReceiptPayload {
  return { operation: "CREATE", data: toBankReceiptRequest(values) };
}
