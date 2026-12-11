import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { McoCreditNoteRequest } from "../types/mcoCreditNote.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const mcoCreditNoteApi = {
  save: (body: McoCreditNoteRequest): ApiRequest<McoCreditNoteRequest> => ({ url: ENDPOINTS.airlinesMcoCreditNote, method: "POST", body }),
};
