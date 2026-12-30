import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { BankReceiptRequest } from "../types/bankReceipt.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const bankReceiptApi = {
  save: (body: BankReceiptRequest): ApiRequest<BankReceiptRequest> => ({ url: ENDPOINTS.airlinesBankReceipt, method: "POST", body }),
};
