import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { ManifestEntryRequest } from "../types/manifestEntry.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const manifestEntryApi = {
  save: (body: ManifestEntryRequest): ApiRequest<ManifestEntryRequest> => ({ url: ENDPOINTS.cargoManifestEntry, method: "POST", body }),
};
