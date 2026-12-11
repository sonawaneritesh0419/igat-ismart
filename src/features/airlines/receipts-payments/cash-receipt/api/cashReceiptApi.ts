import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { CashReceiptRequest } from "../types/cashReceipt.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const cashReceiptApi = {
  save: (body: CashReceiptRequest): ApiRequest<CashReceiptRequest> => ({ url: ENDPOINTS.airlinesCashReceipt, method: "POST", body }),
};
