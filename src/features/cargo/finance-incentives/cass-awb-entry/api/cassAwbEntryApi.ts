import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { CassAwbEntryRequest } from "../types/cassAwbEntry.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const cassAwbEntryApi = {
  save: (body: CassAwbEntryRequest): ApiRequest<CassAwbEntryRequest> => ({ url: ENDPOINTS.cargoCassAwbEntry, method: "POST", body }),
};
