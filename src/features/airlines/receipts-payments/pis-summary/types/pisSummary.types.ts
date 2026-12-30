import type { SelectLookup } from "@/shared/types";

// PIS summary: filters and result row (filters follow the old system screen)
export type PisSummaryFilters = {
  dateFrom: string;
  dateTo: string;
  location: string;
  allLocations: boolean;
  // Cash balance detail / bank balance detail
  reportType: string;
};

// One result row
export type PisSummaryRow = { id: string; location: string; opening: string; receipt: string; deposit: string; closingBalance: string };

// Complete payload printed when Show is pressed (ready for the future API)
export type PisSummaryPayload = { operation: "REPORT"; data: Record<string, unknown> };

export type PisSummaryLookups = { locations: SelectLookup };
