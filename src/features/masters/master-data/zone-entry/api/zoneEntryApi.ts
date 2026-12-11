import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { ZoneEntryRequest } from "../types/zoneEntry.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const zoneEntryApi = {
  save: (body: ZoneEntryRequest): ApiRequest<ZoneEntryRequest> => ({ url: ENDPOINTS.mastersZoneEntry, method: "POST", body }),
};
