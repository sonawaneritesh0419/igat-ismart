import { compactBody } from "@/shared/utils";
import { DETAIL_KEYS } from "../constants/chequeReturnConstants";
import type { ChequeReturnDetails, ChequeReturnFormValues, ChequeReturnPayload, ChequeReturnRequest } from "../types/chequeReturn.types";

// Form -> backend body: trims text and drops blank fields. Checkboxes are kept as true / false.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toChequeReturnRequest(values: ChequeReturnFormValues): ChequeReturnRequest {
  return compactBody(values) as ChequeReturnRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareChequeReturnPayload(values: ChequeReturnFormValues): ChequeReturnPayload {
  return { operation: "CREATE", data: toChequeReturnRequest(values) };
}

// "Get details" response -> form values: keep only the detail fields of this form
export function fromChequeReturnDetails(details: ChequeReturnDetails | null | undefined): Partial<ChequeReturnFormValues> {
  const source = details?.values ?? {};
  const picked: Record<string, unknown> = {};
  for (const key of DETAIL_KEYS) {
    if (key in source) picked[key] = source[key];
  }
  return picked as Partial<ChequeReturnFormValues>;
}
