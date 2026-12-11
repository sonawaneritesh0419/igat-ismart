import type { SelectLookup } from "@/shared/types";

// Daily collection report: filters aani result chi ol (doc section 6)

export type DailyCollectionReportFilters = {
  date: string;
  location: string;
  user: string;
  paymentType: string;
  allUsers: boolean;
};

// Result madhli ek ol
export type DailyCollectionReportRow = { id: string; documentNumber: string; cash: string; cheque: string; card: string };

export type DailyCollectionReportLookups = { locations: SelectLookup; employees: SelectLookup };
