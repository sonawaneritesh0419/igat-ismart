import type { SelectLookup } from "@/shared/types";

// PSR report: filters and result row (filters follow the old system screen)
export type PsrReportFilters = {
  airline: string;
  dateFrom: string;
  dateTo: string;
  // "ALL" = all locations
  location: string;
  station: string;
  // Second station dropdown on the old screen (e.g. "MU All India")
  stationGroup: string;
  psrType: string;
};

// One result row
export type PsrReportRow = { id: string; ticketNumber: string; agent: string; airline: string; fare: string; tax: string; commission: string; netAmount: string };

// Complete payload printed when Show is pressed (ready for the future API)
export type PsrReportPayload = { operation: "REPORT"; data: Record<string, unknown> };

export type PsrReportLookups = { airlines: SelectLookup; locations: SelectLookup };
