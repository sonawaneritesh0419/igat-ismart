import type { SelectLookup } from "@/shared/types";

// PIS summary: filters aani result chi ol (doc section 6)

export type PisSummaryFilters = {
  dateFrom: string;
  dateTo: string;
  location: string;
  reportType: string;
};

// Result madhli ek ol
export type PisSummaryRow = { id: string; location: string; opening: string; receipt: string; deposit: string; closingBalance: string };

export type PisSummaryLookups = { locations: SelectLookup };
