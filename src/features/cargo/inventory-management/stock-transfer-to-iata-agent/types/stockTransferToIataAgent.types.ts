import type { SearchLookup, SelectLookup } from "@/shared/types";

// Stock transfer to IATA agent: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type StockTransferToIataAgentFormValues = {
  transferDate: string;
  airline: string;
  prefix: string;
  seriesFrom: string;
  seriesTo: string;
  agent: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type StockTransferToIataAgentRequest = Partial<StockTransferToIataAgentFormValues>;

// 201 Created
export type StockTransferToIataAgentResponse = { documentNumber: string };

export type StockTransferToIataAgentLookups = { airlines: SelectLookup; agents: SearchLookup };
