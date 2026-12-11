import { compactBody } from "@/shared/utils";
import type { BankReceiptFormValues, BankReceiptRequest } from "../types/bankReceipt.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toBankReceiptRequest(values: BankReceiptFormValues): BankReceiptRequest {
  return compactBody(values, ["voucherNumber"]) as BankReceiptRequest;
}
