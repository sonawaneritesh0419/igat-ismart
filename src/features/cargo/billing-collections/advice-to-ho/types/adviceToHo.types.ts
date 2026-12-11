import type { SearchLookup, SelectLookup } from "@/shared/types";

// Advice to HO: form aani API che types (doc section 6)

// Server kadun aaleli ek ol
export type AdviceToHoLine = { id: string; airline: string; agent: string; creditNote: string; date: string; amount: string; accountCode: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type AdviceToHoFormValues = {
  airline: string;
  agent: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type AdviceToHoRequest = Partial<AdviceToHoFormValues> & { items?: string[] };

// 201 Created
export type AdviceToHoResponse = { documentNumber: string };

// "Get details" cha response
export type AdviceToHoDetails = { values?: Partial<AdviceToHoFormValues>; rows?: AdviceToHoLine[] };

export type AdviceToHoLookups = { airlines: SelectLookup; agents: SearchLookup };
