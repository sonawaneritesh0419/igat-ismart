import type { SearchLookup, SelectLookup } from "@/shared/types";

// Incentive payable: form aani API che types (doc section 6)

// Server kadun aaleli ek ol – Proposed columns
export type IncentivePayableLine = { id: string; agent: string; airline: string; sales: string; incentivePercent: string; incentive: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type IncentivePayableFormValues = {
  agent: string;
  location: string;
  airline: string;
  dateType: string;
  fromDate: string;
  toDate: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type IncentivePayableRequest = Partial<IncentivePayableFormValues>;

// 201 Created
export type IncentivePayableResponse = { documentNumber: string };

// "Get details" cha response
export type IncentivePayableDetails = { values?: Partial<IncentivePayableFormValues>; rows?: IncentivePayableLine[] };

export type IncentivePayableLookups = { agents: SearchLookup; locations: SelectLookup; airlines: SelectLookup };
