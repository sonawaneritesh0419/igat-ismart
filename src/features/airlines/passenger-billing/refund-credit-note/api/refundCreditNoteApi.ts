import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { RefundCreditNoteRequest } from "../types/refundCreditNote.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const refundCreditNoteApi = {
  save: (body: RefundCreditNoteRequest): ApiRequest<RefundCreditNoteRequest> => ({ url: ENDPOINTS.airlinesRefundCreditNote, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesRefundCreditNoteDetails, params }),
};
