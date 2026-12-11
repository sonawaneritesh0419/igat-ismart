import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { PsrDownloadRequest } from "../types/psrDownload.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const psrDownloadApi = {
  save: (body: PsrDownloadRequest): ApiRequest<PsrDownloadRequest> => ({ url: ENDPOINTS.airlinesPsrDownload, method: "POST", body }),
};
