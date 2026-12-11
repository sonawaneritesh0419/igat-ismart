import type { SearchLookup, SelectLookup } from "@/shared/types";

// Adhoc deal approval: filters, deal chi ol aani approve body (doc section 6)
export type AdhocDealApprovalFilters = {
  airline: string;
  agent: string;
  validityFrom: string;
  validityTo: string;
};

export type AdhocDealApprovalRow = { id: string; sector: string; classCarrier: string; from: string; to: string; commission: string };

export type AdhocDealApprovalDecision = { ids: string[]; remarks: string };

export type AdhocDealApprovalLookups = { airlines: SelectLookup; agents: SearchLookup };
