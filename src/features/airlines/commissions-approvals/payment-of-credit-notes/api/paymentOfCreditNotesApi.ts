import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { PaymentOfCreditNotesRequest } from "../types/paymentOfCreditNotes.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const paymentOfCreditNotesApi = {
  save: (body: PaymentOfCreditNotesRequest): ApiRequest<PaymentOfCreditNotesRequest> => ({ url: ENDPOINTS.airlinesPaymentOfCreditNotes, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesPaymentOfCreditNotesDetails, params }),
};
