import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { PaymentOfCreditNotesRequest } from "../types/paymentOfCreditNotes.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const paymentOfCreditNotesApi = {
  save: (body: PaymentOfCreditNotesRequest): ApiRequest<PaymentOfCreditNotesRequest> => ({ url: ENDPOINTS.airlinesPaymentOfCreditNotes, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesPaymentOfCreditNotesDetails, params }),
};
