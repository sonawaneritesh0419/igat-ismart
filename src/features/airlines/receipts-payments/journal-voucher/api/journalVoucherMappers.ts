import { compactBody } from "@/shared/utils";
import type { JournalVoucherFormValues, JournalVoucherPayload, JournalVoucherRequest } from "../types/journalVoucher.types";

// Form -> backend body: trims text and drops blank fields. Checkboxes are kept as true / false.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toJournalVoucherRequest(values: JournalVoucherFormValues): JournalVoucherRequest {
  return compactBody(values) as JournalVoucherRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareJournalVoucherPayload(values: JournalVoucherFormValues): JournalVoucherPayload {
  return { operation: "CREATE", data: toJournalVoucherRequest(values) };
}
