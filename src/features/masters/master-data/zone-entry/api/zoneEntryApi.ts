import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { ZoneEntryRequest } from "../types/zoneEntry.types";

// Request description only: no Axios call here, useApi runs it.
export const zoneEntryApi = {
  save: (body: ZoneEntryRequest): ApiRequest<ZoneEntryRequest> => ({ url: ENDPOINTS.mastersZoneEntry, method: "POST", body }),
};
