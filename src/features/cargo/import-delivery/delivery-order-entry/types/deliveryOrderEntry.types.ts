import type { SearchLookup, SelectLookup } from "@/shared/types";

// Delivery order entry: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type DeliveryOrderEntryFormValues = {
  awbNumber: string;
  date: string;
  manifestNumber: string;
  agent: string;
  airline: string;
  consignee: string;
  address: string;
  gstin: string;
  arrivalFlight: string;
  arrivalDate: string;
  notify: string;
  contents: string;
  description: string;
  pieces: string;
  weight: string;
  freight: string;
  charges: string;
  gst: string;
  grandTotal: string;
  receiptType: string;
  bankDetails: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type DeliveryOrderEntryRequest = Partial<Omit<DeliveryOrderEntryFormValues, "grandTotal">>;

// 201 Created
export type DeliveryOrderEntryResponse = { documentNumber: string };

// "Get details" cha response
export type DeliveryOrderEntryDetails = { values?: Partial<DeliveryOrderEntryFormValues> };

export type DeliveryOrderEntryLookups = { agents: SearchLookup; airlines: SelectLookup };
