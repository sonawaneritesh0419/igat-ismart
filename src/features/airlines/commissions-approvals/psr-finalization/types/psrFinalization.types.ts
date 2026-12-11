import type { SelectLookup } from "@/shared/types";

// PSR finalization: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type PsrFinalizationFormValues = {
  airline: string;
  fortnight: string;
  month: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type PsrFinalizationRequest = Partial<PsrFinalizationFormValues>;

// 201 Created
export type PsrFinalizationResponse = { documentNumber: string };

export type PsrFinalizationLookups = { airlines: SelectLookup };
