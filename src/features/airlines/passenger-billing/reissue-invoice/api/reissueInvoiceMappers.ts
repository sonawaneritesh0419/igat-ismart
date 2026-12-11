import { compactBody } from "@/shared/utils";
import type { ReissueInvoiceFormValues, ReissueInvoiceRequest } from "../types/reissueInvoice.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toReissueInvoiceRequest(values: ReissueInvoiceFormValues): ReissueInvoiceRequest {
  return compactBody(values, ["invoiceNumber"]) as ReissueInvoiceRequest;
}
