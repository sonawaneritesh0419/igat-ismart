import type { SearchLookup, SelectLookup } from "@/shared/types";

// Bank receipt: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type BankReceiptFormValues = {
  voucherDate: string;
  airline: string;
  transactionType: string;
  particulars: string;
  remarks: string;
  paymentType: string;
  chequeOrUtrNumber: string;
  date: string;
  bank: string;
  debitAccount: string;
  creditAccount: string;
  amount: string;
  taxAmount: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type BankReceiptRequest = Partial<BankReceiptFormValues>;

// 201 Created
export type BankReceiptResponse = { documentNumber: string };

export type BankReceiptLookups = { airlines: SelectLookup; banks: SelectLookup; accounts: SearchLookup };
