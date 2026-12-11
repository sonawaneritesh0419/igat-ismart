import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { HertzInvoiceRequest } from "../types/hertzInvoice.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const hertzInvoiceApi = {
  save: (body: HertzInvoiceRequest): ApiRequest<HertzInvoiceRequest> => ({ url: ENDPOINTS.cabServiceHertzInvoice, method: "POST", body }),
};
