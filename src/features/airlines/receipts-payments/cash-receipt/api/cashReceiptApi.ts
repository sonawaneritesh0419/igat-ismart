import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { CashReceiptRequest } from "../types/cashReceipt.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const cashReceiptApi = {
  save: (body: CashReceiptRequest): ApiRequest<CashReceiptRequest> => ({ url: ENDPOINTS.airlinesCashReceipt, method: "POST", body }),
};
