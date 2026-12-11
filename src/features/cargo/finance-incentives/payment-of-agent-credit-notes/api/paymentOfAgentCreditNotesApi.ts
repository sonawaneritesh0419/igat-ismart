import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { PaymentOfAgentCreditNotesRequest } from "../types/paymentOfAgentCreditNotes.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const paymentOfAgentCreditNotesApi = {
  save: (body: PaymentOfAgentCreditNotesRequest): ApiRequest<PaymentOfAgentCreditNotesRequest> => ({ url: ENDPOINTS.cargoPaymentOfAgentCreditNotes, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.cargoPaymentOfAgentCreditNotesDetails, params }),
};
