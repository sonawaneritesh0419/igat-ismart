import type { SelectLookup } from "@/shared/types";

// Data listing: filters aani result chi ol (doc section 6)

export type DataListingFilters = {
  transactionType: string;
  dateFrom: string;
  dateTo: string;
  location: string;
  creditCode: string;
  agentCode: string;
  airline: string;
};

// Result madhli ek ol
export type DataListingRow = { id: string; document: string; date: string; agent: string; amount: string };

export type DataListingLookups = { locations: SelectLookup; airlines: SelectLookup };
