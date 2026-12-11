import type { SearchLookup, SelectLookup } from "@/shared/types";

// Import AWB: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type ImportAwbFormValues = {
  manifestNumber: string;
  totalAwbs: string;
  remainingAwbs: string;
  awbNumber: string;
  airline: string;
  agent: string;
  consignee: string;
  address: string;
  city: string;
  gstin: string;
  origin: string;
  arrivalFlight: string;
  arrivalDate: string;
  notify: string;
  contents: string;
  pieces: string;
  weight: string;
  description: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type ImportAwbRequest = Partial<ImportAwbFormValues>;

// 201 Created (Import AWB: baki AWB suddha)
export type ImportAwbResponse = { documentNumber: string; remainingAwbs?: string };

export type ImportAwbLookups = { airlines: SelectLookup; agents: SearchLookup };
