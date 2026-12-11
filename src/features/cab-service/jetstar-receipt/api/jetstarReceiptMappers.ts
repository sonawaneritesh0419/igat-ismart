import { compactBody } from "@/shared/utils";
import type { JetstarReceiptFormValues, JetstarReceiptRequest } from "../types/jetstarReceipt.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toJetstarReceiptRequest(values: JetstarReceiptFormValues): JetstarReceiptRequest {
  return compactBody(values, ["voucherNumber", "total"]) as JetstarReceiptRequest;
}
