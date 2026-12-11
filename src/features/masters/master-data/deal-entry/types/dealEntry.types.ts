import type { SearchLookup, SelectLookup } from "@/shared/types";

// Deal entry: form aani API che types (doc section 6)

// Ek ol (line item)
export type DealEntryLine = { sector: string; classCarrier1: string; classCarrier2: string; classCarrier3: string; from: string; to: string; commission: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type DealEntryFormValues = {
  tourCode: string;
  fareBasis: string;
  airline: string;
  validityFrom: string;
  validityTo: string;
  agent: string;
  lines: DealEntryLine[];
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type DealEntryRequest = Partial<DealEntryFormValues>;

// 201 Created
export type DealEntryResponse = { documentNumber: string };

export type DealEntryLookups = { airlines: SelectLookup; agents: SearchLookup };
