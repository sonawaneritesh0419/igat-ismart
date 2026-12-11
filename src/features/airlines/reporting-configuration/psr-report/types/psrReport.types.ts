import type { SelectLookup } from "@/shared/types";

// PSR report: filters aani result chi ol (doc section 6)

export type PsrReportFilters = {
  airline: string;
  dateFrom: string;
  dateTo: string;
  station: string;
  psrType: string;
};

// Result madhli ek ol (Proposed columns)
export type PsrReportRow = { id: string; ticketNumber: string; agent: string; airline: string; fare: string; tax: string; commission: string; netAmount: string };

export type PsrReportLookups = { airlines: SelectLookup; locations: SelectLookup };
