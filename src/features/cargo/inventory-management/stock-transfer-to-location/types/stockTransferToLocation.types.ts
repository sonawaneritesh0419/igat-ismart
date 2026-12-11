import type { SelectLookup } from "@/shared/types";

// Stock transfer to location: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type StockTransferToLocationFormValues = {
  transferDate: string;
  airline: string;
  prefix: string;
  seriesFrom: string;
  seriesTo: string;
  location: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type StockTransferToLocationRequest = Partial<StockTransferToLocationFormValues>;

// 201 Created
export type StockTransferToLocationResponse = { documentNumber: string };

export type StockTransferToLocationLookups = { airlines: SelectLookup; locations: SelectLookup };
