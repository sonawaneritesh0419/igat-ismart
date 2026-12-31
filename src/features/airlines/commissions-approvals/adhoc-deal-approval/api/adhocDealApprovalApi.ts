import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { AdhocDealApprovalRequest } from "../types/adhocDealApproval.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const adhocDealApprovalApi = {
  save: (body: AdhocDealApprovalRequest): ApiRequest<AdhocDealApprovalRequest> => ({ url: ENDPOINTS.airlinesAdhocDealApproval, method: "POST", body }),
};
