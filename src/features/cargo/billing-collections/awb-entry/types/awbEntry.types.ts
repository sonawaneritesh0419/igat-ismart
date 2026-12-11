import type { SearchLookup, SelectLookup } from "@/shared/types";

// AWB entry: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type AwbEntryFormValues = {
  date: string;
  awbNumber: string;
  airline: string;
  agent: string;
  passport: string;
  shipperName: string;
  shipperAddress: string;
  consigneeName: string;
  consigneeAddress: string;
  awbType: string;
  rateType: string;
  flightNumber: string;
  issueDate: string;
  manifestDate: string;
  origin: string;
  destination: string;
  via: string;
  pieces: string;
  grossWeight: string;
  chargeableWeight: string;
  rate: string;
  freightCharge: string;
  dueCarrier: string;
  dueAgent: string;
  prepaidOrCollect: string;
  remarks: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type AwbEntryRequest = Partial<Omit<AwbEntryFormValues, "freightCharge">>;

// 201 Created
export type AwbEntryResponse = { documentNumber: string };

export type AwbEntryLookups = { airlines: SelectLookup; agents: SearchLookup };
