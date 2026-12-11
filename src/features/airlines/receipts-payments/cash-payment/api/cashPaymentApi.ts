import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { CashPaymentRequest } from "../types/cashPayment.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const cashPaymentApi = {
  save: (body: CashPaymentRequest): ApiRequest<CashPaymentRequest> => ({ url: ENDPOINTS.airlinesCashPayment, method: "POST", body }),
};
