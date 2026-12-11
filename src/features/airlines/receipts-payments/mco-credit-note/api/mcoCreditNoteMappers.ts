import { compactBody } from "@/shared/utils";
import type { McoCreditNoteFormValues, McoCreditNoteRequest } from "../types/mcoCreditNote.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toMcoCreditNoteRequest(values: McoCreditNoteFormValues): McoCreditNoteRequest {
  return compactBody(values, ["creditNoteNumber", "netCredit"]) as McoCreditNoteRequest;
}
