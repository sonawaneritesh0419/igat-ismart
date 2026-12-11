import type { SelectLookup } from "@/shared/types";

// Reissue charges: form aani API che types (doc section 6)

// Ek ol (line item)
export type ReissueChargesLine = { description: string; applicable: string; commissionablePercent: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type ReissueChargesFormValues = {
  airline: string;
  lines: ReissueChargesLine[];
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type ReissueChargesRequest = Partial<ReissueChargesFormValues>;

// 201 Created
export type ReissueChargesResponse = { documentNumber: string };

export type ReissueChargesLookups = { airlines: SelectLookup };
