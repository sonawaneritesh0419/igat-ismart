import type { SelectLookup } from "@/shared/types";

// TDS calculation: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type TdsCalculationFormValues = {
  airline: string;
  fortnight: string;
  month: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type TdsCalculationRequest = Partial<TdsCalculationFormValues>;

// 201 Created
export type TdsCalculationResponse = { documentNumber: string };

export type TdsCalculationLookups = { airlines: SelectLookup };
