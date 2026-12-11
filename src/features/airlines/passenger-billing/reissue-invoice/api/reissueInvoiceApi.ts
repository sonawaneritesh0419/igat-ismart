import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { ReissueInvoiceRequest } from "../types/reissueInvoice.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const reissueInvoiceApi = {
  save: (body: ReissueInvoiceRequest): ApiRequest<ReissueInvoiceRequest> => ({ url: ENDPOINTS.airlinesReissueInvoice, method: "POST", body }),
};
