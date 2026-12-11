import type { SearchLookup, SelectLookup } from "@/shared/types";

// Cheque dishonour: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type ChequeDishonourFormValues = {
  voucherDate: string;
  chequeNumber: string;
  bankReceiptNumber: string;
  bankReceiptDate: string;
  chequeDate: string;
  drawnOn: string;
  debtor: string;
  payInSlipBatch: string;
  amount: string;
  bankCharges: string;
  gst: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type ChequeDishonourRequest = Partial<ChequeDishonourFormValues>;

// 201 Created
export type ChequeDishonourResponse = { documentNumber: string };

// "Get details" cha response
export type ChequeDishonourDetails = { values?: Partial<ChequeDishonourFormValues> };

export type ChequeDishonourLookups = { banks: SelectLookup; agents: SearchLookup };
