import type { SelectLookup } from "@/shared/types";

// CSR to airlines: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type CsrToAirlinesFormValues = {
  airline: string;
  location: string;
  fortnight: string;
  month: string;
  manifestDateBasis: string;
  prepaidOrCollect: string;
  gsaOption: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type CsrToAirlinesRequest = Partial<CsrToAirlinesFormValues>;

// 201 Created
export type CsrToAirlinesResponse = { documentNumber: string };

export type CsrToAirlinesLookups = { airlines: SelectLookup; locations: SelectLookup };
