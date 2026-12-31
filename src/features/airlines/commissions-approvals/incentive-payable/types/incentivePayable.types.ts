import type { SearchLookup, SelectLookup } from "@/shared/types";

// Incentive payable: form and API types (fields follow the old system screen)

// One row returned by "Get details"
export type IncentivePayableLine = { id: string; agent: string; airline: string; sales: string; incentivePercent: string; incentive: string };

// Form values (all text; dates as yyyy-MM-dd)
export type IncentivePayableFormValues = {
  agent: string;
  location: string;
  airline: string;
  // Type of date: date of issue / date of document
  dateType: string;
  fromDate: string;
  toDate: string;
};

// Body for the backend
export type IncentivePayableRequest = Partial<IncentivePayableFormValues>;

// 201 Created
export type IncentivePayableResponse = { documentNumber: string };

// "Get details" response
export type IncentivePayableDetails = { rows?: IncentivePayableLine[] };

// Complete payload printed after a successful save (ready for the future API)
export type IncentivePayablePayload = { operation: "CREATE"; data: IncentivePayableRequest };

export type IncentivePayableLookups = { agents: SearchLookup; locations: SelectLookup; airlines: SelectLookup };
