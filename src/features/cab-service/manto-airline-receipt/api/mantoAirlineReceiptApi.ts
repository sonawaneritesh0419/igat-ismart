import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { MantoAirlineReceiptRequest } from "../types/mantoAirlineReceipt.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const mantoAirlineReceiptApi = {
  save: (body: MantoAirlineReceiptRequest): ApiRequest<MantoAirlineReceiptRequest> => ({ url: ENDPOINTS.cabServiceMantoAirlineReceipt, method: "POST", body }),
};
