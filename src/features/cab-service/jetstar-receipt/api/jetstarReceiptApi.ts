import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { JetstarReceiptRequest } from "../types/jetstarReceipt.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const jetstarReceiptApi = {
  save: (body: JetstarReceiptRequest): ApiRequest<JetstarReceiptRequest> => ({ url: ENDPOINTS.cabServiceJetstarReceipt, method: "POST", body }),
};
