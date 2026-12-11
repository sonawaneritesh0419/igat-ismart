import type { SearchLookup } from "@/shared/types";

// Jetstar receipt: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type JetstarReceiptFormValues = {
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
  cancellationCharges: string;
  serviceCharges: string;
  gst: string;
  total: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type JetstarReceiptRequest = Partial<Omit<JetstarReceiptFormValues, "total">>;

// 201 Created
export type JetstarReceiptResponse = { documentNumber: string };

export type JetstarReceiptLookups = { agents: SearchLookup; accounts: SearchLookup };
