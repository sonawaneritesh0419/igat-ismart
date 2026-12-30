import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { CashPaymentRequest } from "../types/cashPayment.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const cashPaymentApi = {
  save: (body: CashPaymentRequest): ApiRequest<CashPaymentRequest> => ({ url: ENDPOINTS.airlinesCashPayment, method: "POST", body }),
};
