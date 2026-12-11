import type { SelectLookup } from "@/shared/types";

// Airline taxes: form aani API che types (doc section 6)

// Ek ol (line item)
export type AirlineTaxesLine = { taxDescription: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type AirlineTaxesFormValues = {
  airline: string;
  lines: AirlineTaxesLine[];
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type AirlineTaxesRequest = Partial<AirlineTaxesFormValues>;

// 201 Created
export type AirlineTaxesResponse = { documentNumber: string };

export type AirlineTaxesLookups = { airlines: SelectLookup };
