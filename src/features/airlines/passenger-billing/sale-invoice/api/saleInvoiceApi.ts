import type { ApiRequest, QueryParams } from "@/shared/types";
import type { SaleInvoiceSaveRequest } from "../types/saleInvoiceApi.types";
import { SALE_INVOICE_ENDPOINTS } from "./saleInvoiceEndpoints";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi / useServerTable chalavtat.
export const saleInvoiceApi = {
  list: (params: QueryParams): ApiRequest => ({ url: SALE_INVOICE_ENDPOINTS.list, params }),
  save: (body: SaleInvoiceSaveRequest): ApiRequest<SaleInvoiceSaveRequest> => ({
    url: SALE_INVOICE_ENDPOINTS.save,
    method: "POST",
    body,
  }),
};
