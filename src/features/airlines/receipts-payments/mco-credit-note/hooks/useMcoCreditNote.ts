import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useSearchLookup } from "@/shared/hooks";
import { mcoCreditNoteApi } from "../api/mcoCreditNoteApi";
import { toMcoCreditNoteRequest } from "../api/mcoCreditNoteMappers";
import { defaultValues } from "../constants/mcoCreditNoteConstants";
import type { McoCreditNoteFormValues, McoCreditNoteResponse } from "../types/mcoCreditNote.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useMcoCreditNote() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<McoCreditNoteFormValues, McoCreditNoteResponse>({
    defaultValues,
    documentLabel: "MCO credit note",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => mcoCreditNoteApi.save(toMcoCreditNoteRequest(values)),
  });
  return { entry, lookups: { agents } };
}
