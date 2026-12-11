import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { DealEntryRequest } from "../types/dealEntry.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const dealEntryApi = {
  save: (body: DealEntryRequest): ApiRequest<DealEntryRequest> => ({ url: ENDPOINTS.mastersDealEntry, method: "POST", body }),
};
