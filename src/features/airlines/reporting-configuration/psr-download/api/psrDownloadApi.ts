import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { PsrDownloadRequest } from "../types/psrDownload.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const psrDownloadApi = {
  save: (body: PsrDownloadRequest): ApiRequest<PsrDownloadRequest> => ({ url: ENDPOINTS.airlinesPsrDownload, method: "POST", body }),
};
