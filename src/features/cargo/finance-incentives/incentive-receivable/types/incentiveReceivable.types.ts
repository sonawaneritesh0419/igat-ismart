import type { SelectLookup } from "@/shared/types";

// Incentive receivable: form aani API che types (doc section 6)

// Server kadun aaleli ek ol
export type IncentiveReceivableLine = { id: string; awb: string; date: string; agent: string; freight: string; incentive: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type IncentiveReceivableFormValues = {
  airline: string;
  dateType: string;
  fromDate: string;
  toDate: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type IncentiveReceivableRequest = Partial<IncentiveReceivableFormValues>;

// 201 Created
export type IncentiveReceivableResponse = { documentNumber: string };

// "Get details" cha response
export type IncentiveReceivableDetails = { values?: Partial<IncentiveReceivableFormValues>; rows?: IncentiveReceivableLine[] };

export type IncentiveReceivableLookups = { airlines: SelectLookup };
