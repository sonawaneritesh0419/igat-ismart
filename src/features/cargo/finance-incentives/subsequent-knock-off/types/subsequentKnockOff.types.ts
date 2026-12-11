import type { SearchLookup } from "@/shared/types";

// Subsequent knock off: form aani API che types (doc section 6)

// Server kadun aaleli ek ol – Proposed columns
export type SubsequentKnockOffLine = { id: string; documentNumber: string; date: string; amount: string; balance: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type SubsequentKnockOffFormValues = {
  agent: string;
  adjustmentType: string;
  documentType: string;
  documentNumber: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type SubsequentKnockOffRequest = Partial<SubsequentKnockOffFormValues> & { items?: string[] };

// 201 Created
export type SubsequentKnockOffResponse = { documentNumber: string };

// "Get details" cha response
export type SubsequentKnockOffDetails = { values?: Partial<SubsequentKnockOffFormValues>; rows?: SubsequentKnockOffLine[] };

export type SubsequentKnockOffLookups = { agents: SearchLookup };
