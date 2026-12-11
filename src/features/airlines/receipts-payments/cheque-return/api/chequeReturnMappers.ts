import { compactBody } from "@/shared/utils";
import type { ChequeReturnFormValues, ChequeReturnRequest } from "../types/chequeReturn.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toChequeReturnRequest(values: ChequeReturnFormValues): ChequeReturnRequest {
  return compactBody(values, ["voucherNumber"]) as ChequeReturnRequest;
}
