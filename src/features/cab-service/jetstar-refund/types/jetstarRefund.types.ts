import type { SearchLookup } from "@/shared/types";

// Jetstar refund: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type JetstarRefundFormValues = {
  invoiceNumber: string;
  voucherDate: string;
  receivedFrom: string;
  pnr: string;
  sector: string;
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
export type JetstarRefundRequest = Partial<Omit<JetstarRefundFormValues, "total">>;

// 201 Created
export type JetstarRefundResponse = { documentNumber: string };

export type JetstarRefundLookups = { agents: SearchLookup };
