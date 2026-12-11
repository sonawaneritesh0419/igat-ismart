import { compactBody } from "@/shared/utils";
import type { MantoAirlineReceiptFormValues, MantoAirlineReceiptRequest } from "../types/mantoAirlineReceipt.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toMantoAirlineReceiptRequest(values: MantoAirlineReceiptFormValues): MantoAirlineReceiptRequest {
  return compactBody(values, ["voucherNumber", "total"]) as MantoAirlineReceiptRequest;
}
