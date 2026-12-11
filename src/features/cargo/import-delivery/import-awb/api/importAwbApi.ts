import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { ImportAwbRequest } from "../types/importAwb.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const importAwbApi = {
  save: (body: ImportAwbRequest): ApiRequest<ImportAwbRequest> => ({ url: ENDPOINTS.cargoImportAwb, method: "POST", body }),
};
