import type { SelectLookup } from "@/shared/types";

// Stock surrender to airline: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type StockSurrenderToAirlineFormValues = {
  surrenderDate: string;
  airline: string;
  prefix: string;
  seriesFrom: string;
  seriesTo: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type StockSurrenderToAirlineRequest = Partial<StockSurrenderToAirlineFormValues>;

// 201 Created
export type StockSurrenderToAirlineResponse = { documentNumber: string };

export type StockSurrenderToAirlineLookups = { airlines: SelectLookup };
