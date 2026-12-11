import type { SelectLookup } from "@/shared/types";

// AWB report: filters aani result chi ol (doc section 6)

export type AwbReportFilters = {
  searchOption: string;
  dateFrom: string;
  dateTo: string;
  location: string;
  dateBasis: string;
};

// Result madhli ek ol
export type AwbReportRow = { id: string; awb: string; airline: string; location: string; date: string; weight: string };

export type AwbReportLookups = { locations: SelectLookup };
