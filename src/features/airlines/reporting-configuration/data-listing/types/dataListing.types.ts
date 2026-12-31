import type { SelectLookup } from "@/shared/types";

// Data listing: filters and result row (filters follow the old system screen)
export type DataListingFilters = {
  transactionType: string;
  dateFrom: string;
  dateTo: string;
  // "ALL" = all locations / airlines
  location: string;
  creditCode1: string;
  creditCode2: string;
  creditCode3: string;
  jetstarAgent: string;
  airline: string;
};

// One result row
export type DataListingRow = { id: string; document: string; date: string; agent: string; amount: string };

// Complete payload printed when Show is pressed (ready for the future API)
export type DataListingPayload = { operation: "REPORT"; data: Record<string, unknown> };

export type DataListingLookups = { locations: SelectLookup; airlines: SelectLookup; debtors: SelectLookup; agents: SelectLookup };
