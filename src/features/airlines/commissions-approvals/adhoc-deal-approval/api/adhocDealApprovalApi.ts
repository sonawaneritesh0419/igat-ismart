import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { AdhocDealApprovalDecision } from "../types/adhocDealApproval.types";

// Pending deals list, and approve / reject actions.
export const adhocDealApprovalApi = {
  list: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.airlinesAdhocDealApproval, params }),
  approve: (body: AdhocDealApprovalDecision): ApiRequest<AdhocDealApprovalDecision> => ({ url: ENDPOINTS.airlinesAdhocDealApprovalApprove, method: "POST", body }),
  reject: (body: AdhocDealApprovalDecision): ApiRequest<AdhocDealApprovalDecision> => ({ url: ENDPOINTS.airlinesAdhocDealApprovalReject, method: "POST", body }),
};
