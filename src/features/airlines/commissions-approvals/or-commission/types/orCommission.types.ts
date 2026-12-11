import type { SelectLookup } from "@/shared/types";

// OR commission: form aani API che types (doc section 6)

// Server kadun aaleli ek ol – Proposed columns
export type OrCommissionLine = { id: string; ticketNumber: string; agent: string; fare: string; orPercent: string; orAmount: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type OrCommissionFormValues = {
  airline: string;
  status: string;
  location: string;
  fortnight: string;
  month: string;
  saleOrRefund: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type OrCommissionRequest = Partial<OrCommissionFormValues>;

// 201 Created
export type OrCommissionResponse = { documentNumber: string };

// "Get details" cha response
export type OrCommissionDetails = { values?: Partial<OrCommissionFormValues>; rows?: OrCommissionLine[] };

export type OrCommissionLookups = { airlines: SelectLookup; locations: SelectLookup };
