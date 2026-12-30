import { compactBody } from "@/shared/utils";
import type { McoCreditNoteFormValues, McoCreditNotePayload, McoCreditNoteRequest } from "../types/mcoCreditNote.types";

// Form -> backend body: trims text and drops blank fields. Checkboxes are kept as true / false.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toMcoCreditNoteRequest(values: McoCreditNoteFormValues): McoCreditNoteRequest {
  return compactBody(values, ["netCredit"]) as McoCreditNoteRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareMcoCreditNotePayload(values: McoCreditNoteFormValues): McoCreditNotePayload {
  return { operation: "CREATE", data: toMcoCreditNoteRequest(values) };
}
