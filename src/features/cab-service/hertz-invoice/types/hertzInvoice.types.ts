import type { SearchLookup, SelectLookup } from "@/shared/types";

// Hertz invoice: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type HertzInvoiceFormValues = {
  receiptType: string;
  voucherDate: string;
  receivedFrom: string;
  office: string;
  currency: string;
  reservationNumber: string;
  pickupDate: string;
  returnDate: string;
  location: string;
  debitAccount: string;
  creditAccount: string;
  particulars: string;
  remarks: string;
  amountInr: string;
  foreignCurrencyAmount: string;
  roe: string;
  commission: string;
  gst: string;
  tds: string;
  netAmount: string;
  payer: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type HertzInvoiceRequest = Partial<Omit<HertzInvoiceFormValues, "netAmount">>;

// 201 Created
export type HertzInvoiceResponse = { documentNumber: string };

export type HertzInvoiceLookups = { agents: SearchLookup; locations: SelectLookup; accounts: SearchLookup };
