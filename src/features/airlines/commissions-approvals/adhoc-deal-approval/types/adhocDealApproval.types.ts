import type { SearchLookup, SelectLookup } from "@/shared/types";

// Adhoc deal approval: form and API types (fields follow the old system screen)

// One sector row: sector (from / to city), 5 class / carrier pairs, validity dates and weekend charge flag
export type AdhocDealSector = {
  origin: string;
  destination: string;
  class1: string;
  carrier1: string;
  class2: string;
  carrier2: string;
  class3: string;
  carrier3: string;
  class4: string;
  carrier4: string;
  class5: string;
  carrier5: string;
  fromDate: string;
  toDate: string;
  weekendChargeApplicable: boolean;
};

// Form values (all text; dates as yyyy-MM-dd)
export type AdhocDealApprovalFormValues = {
  tourCode: string;
  fareBasis: string;
  pnrNumber: string;
  airline: string;
  validityFrom: string;
  validityTo: string;
  agent: string;
  // Dynamic rows: 1 by default, + adds a sector (up to 20), delete removes one
  sectors: AdhocDealSector[];
  // Calculation basis: percentage / net net fare
  calculationBasis: string;
  percentage: string;
  netOfIata: boolean;
  costPrice: string;
  stopoverCharges: string;
  stopoverCount: string;
  weekendCharges: string;
};

// Body for the backend: sector rows are sent without blank fields; empty rows are left out
export type AdhocDealApprovalRequest = Partial<Omit<AdhocDealApprovalFormValues, "sectors">> & { sectors?: Partial<AdhocDealSector>[] };

// 201 Created
export type AdhocDealApprovalResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type AdhocDealApprovalPayload = { operation: "CREATE"; data: AdhocDealApprovalRequest };

export type AdhocDealApprovalLookups = { airlines: SelectLookup; agents: SearchLookup };
