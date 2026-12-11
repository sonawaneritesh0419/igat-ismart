import { compactBody } from "@/shared/utils";
import type { JournalVoucherFormValues, JournalVoucherRequest } from "../types/journalVoucher.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toJournalVoucherRequest(values: JournalVoucherFormValues): JournalVoucherRequest {
  return compactBody(values, ["voucherNumber"]) as JournalVoucherRequest;
}
