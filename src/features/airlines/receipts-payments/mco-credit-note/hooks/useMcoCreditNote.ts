import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { mcoCreditNoteApi } from "../api/mcoCreditNoteApi";
import { prepareMcoCreditNotePayload, toMcoCreditNoteRequest } from "../api/mcoCreditNoteMappers";
import { defaultValues } from "../constants/mcoCreditNoteConstants";
import type { McoCreditNoteFormValues, McoCreditNoteResponse } from "../types/mcoCreditNote.types";
import { logMcoCreditNoteEvent, logMcoCreditNotePayload } from "../utils/mcoCreditNoteEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useMcoCreditNote() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<McoCreditNoteFormValues, McoCreditNoteResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "MCO credit note",
    // Money screen: ask before saving
    confirmBeforeSave: true,
    saveRequest: (values) => logMcoCreditNoteEvent("Submit", mcoCreditNoteApi.save(toMcoCreditNoteRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logMcoCreditNotePayload(prepareMcoCreditNotePayload(values), response);
      form.reset(defaultValues);
    },
  });
  return { entry, lookups: { agents } };
}
