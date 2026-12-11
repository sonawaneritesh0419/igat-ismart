import { compactBody } from "@/shared/utils";
import type { HertzInvoiceFormValues, HertzInvoiceRequest } from "../types/hertzInvoice.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toHertzInvoiceRequest(values: HertzInvoiceFormValues): HertzInvoiceRequest {
  return compactBody(values, ["voucherNumber", "netAmount"]) as HertzInvoiceRequest;
}
