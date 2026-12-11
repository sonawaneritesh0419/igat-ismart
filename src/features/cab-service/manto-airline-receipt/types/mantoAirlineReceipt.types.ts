import type { SearchLookup } from "@/shared/types";

// Manto airline receipt: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type MantoAirlineReceiptFormValues = {
  receiptType: string;
  voucherDate: string;
  receivedFrom: string;
  pnr: string;
  flightCode: string;
  sector: string;
  tripType: string;
  debitAccount: string;
  creditAccount: string;
  particulars: string;
  remarks: string;
  exchangeRate: string;
  fare: string;
  tax: string;
  serviceCharge: string;
  total: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type MantoAirlineReceiptRequest = Partial<Omit<MantoAirlineReceiptFormValues, "total">>;

// 201 Created
export type MantoAirlineReceiptResponse = { documentNumber: string };

export type MantoAirlineReceiptLookups = { agents: SearchLookup; accounts: SearchLookup };
