import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { DeliveryOrderEntryRequest } from "../types/deliveryOrderEntry.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const deliveryOrderEntryApi = {
  save: (body: DeliveryOrderEntryRequest): ApiRequest<DeliveryOrderEntryRequest> => ({ url: ENDPOINTS.cargoDeliveryOrderEntry, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.cargoDeliveryOrderEntryDetails, params }),
};
