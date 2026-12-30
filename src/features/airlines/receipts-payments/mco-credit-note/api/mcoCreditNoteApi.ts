import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { McoCreditNoteRequest } from "../types/mcoCreditNote.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const mcoCreditNoteApi = {
  save: (body: McoCreditNoteRequest): ApiRequest<McoCreditNoteRequest> => ({ url: ENDPOINTS.airlinesMcoCreditNote, method: "POST", body }),
};
