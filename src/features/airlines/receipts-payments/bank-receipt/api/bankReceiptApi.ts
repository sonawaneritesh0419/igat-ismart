import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { BankReceiptRequest } from "../types/bankReceipt.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const bankReceiptApi = {
  save: (body: BankReceiptRequest): ApiRequest<BankReceiptRequest> => ({ url: ENDPOINTS.airlinesBankReceipt, method: "POST", body }),
};
