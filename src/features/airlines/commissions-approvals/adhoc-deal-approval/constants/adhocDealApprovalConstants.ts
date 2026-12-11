import { pageMetaFromRoute } from "@/shared/components/common";
import type { AdhocDealApprovalFilters } from "../types/adhocDealApproval.types";

export const ROUTE_ID = "airlines.adhoc-deal-approval";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Review the pending deals, then approve or reject them.");

export const defaultFilters: AdhocDealApprovalFilters = {
  airline: "",
  agent: "",
  validityFrom: "",
  validityTo: "",
};
