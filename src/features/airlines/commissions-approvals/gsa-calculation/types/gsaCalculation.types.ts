import type { SelectLookup } from "@/shared/types";

// GSA calculation: form aani API che types (doc section 6)

// Server kadun aaleli ek ol
export type GsaCalculationLine = { id: string; ticketNumber: string; tourCode: string; fareBasis: string; basic: string; iata: string; or: string; gsaCommission: string; location: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type GsaCalculationFormValues = {
  airline: string;
  saleOrRefund: string;
  fortnight: string;
  month: string;
  gsaCommissionPercent: string;
  status: string;
  location: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type GsaCalculationRequest = Partial<GsaCalculationFormValues>;

// 201 Created
export type GsaCalculationResponse = { documentNumber: string };

// "Get details" cha response
export type GsaCalculationDetails = { values?: Partial<GsaCalculationFormValues>; rows?: GsaCalculationLine[] };

export type GsaCalculationLookups = { airlines: SelectLookup; locations: SelectLookup };
