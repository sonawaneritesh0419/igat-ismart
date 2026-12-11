import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { AwbEntryRequest } from "../types/awbEntry.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const awbEntryApi = {
  save: (body: AwbEntryRequest): ApiRequest<AwbEntryRequest> => ({ url: ENDPOINTS.cargoAwbEntry, method: "POST", body }),
};
