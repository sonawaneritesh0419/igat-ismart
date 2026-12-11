import type { SearchLookup, SelectLookup } from "@/shared/types";

// Cheque return: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type ChequeReturnFormValues = {
  voucherDate: string;
  chequeNumber: string;
  bankReceiptNumber: string;
  bankReceiptDate: string;
  chequeDate: string;
  drawnOn: string;
  debtor: string;
  amount: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type ChequeReturnRequest = Partial<ChequeReturnFormValues>;

// 201 Created
export type ChequeReturnResponse = { documentNumber: string };

// "Get details" cha response
export type ChequeReturnDetails = { values?: Partial<ChequeReturnFormValues> };

export type ChequeReturnLookups = { banks: SelectLookup; agents: SearchLookup };
