import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { PsrReportingSetupRequest } from "../types/psrReportingSetup.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const psrReportingSetupApi = {
  save: (body: PsrReportingSetupRequest): ApiRequest<PsrReportingSetupRequest> => ({ url: ENDPOINTS.mastersPsrReportingSetup, method: "POST", body }),
};
