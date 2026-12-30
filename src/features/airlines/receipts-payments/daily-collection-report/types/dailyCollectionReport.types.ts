import type { SelectLookup } from "@/shared/types";

// Daily collection report: filters and result row (filters follow the old system screen)
export type DailyCollectionReportFilters = {
  date: string;
  location: string;
  user: string;
  // Type radio: cash / cheque / credit card
  paymentType: string;
  allUsers: boolean;
};

// One result row
export type DailyCollectionReportRow = { id: string; documentNumber: string; cash: string; cheque: string; card: string };

// Complete payload printed when Show is pressed (ready for the future API)
export type DailyCollectionReportPayload = { operation: "REPORT"; data: Record<string, unknown> };

export type DailyCollectionReportLookups = { locations: SelectLookup; employees: SelectLookup };
