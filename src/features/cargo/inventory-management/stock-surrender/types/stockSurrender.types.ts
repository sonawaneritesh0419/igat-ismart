import type { SearchLookup, SelectLookup } from "@/shared/types";

// Stock surrender: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type StockSurrenderFormValues = {
  agentOrLocation: string;
  surrenderDate: string;
  airline: string;
  prefix: string;
  seriesFrom: string;
  seriesTo: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type StockSurrenderRequest = Partial<StockSurrenderFormValues>;

// 201 Created
export type StockSurrenderResponse = { documentNumber: string };

export type StockSurrenderLookups = { agents: SearchLookup; airlines: SelectLookup };
