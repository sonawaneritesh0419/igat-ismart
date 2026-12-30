import { compactBody } from "@/shared/utils";
import type { PayInSlipFormValues, PayInSlipPayload, PayInSlipRequest } from "../types/payInSlip.types";

// Form -> backend body: trims text and drops blank fields. Checkboxes are kept as true / false.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toPayInSlipRequest(values: PayInSlipFormValues): PayInSlipRequest {
  const body = compactBody(values) as PayInSlipRequest;
  // Cash deposit: document type and clearing type do not apply (they are locked on screen)
  if (values.depositType === "CASH") {
    delete body.documentType;
    delete body.clearingType;
  } else {
    // Cheque deposit: no cash denominations
    delete body.denominations;
  }
  return body;
}

// Complete API-ready payload (same data as the save request)
export function preparePayInSlipPayload(values: PayInSlipFormValues): PayInSlipPayload {
  return { operation: "CREATE", data: toPayInSlipRequest(values) };
}
