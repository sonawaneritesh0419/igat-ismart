import type { SearchLookup, SelectLookup } from "@/shared/types";

// Bank receipt: form and API types (fields follow the old system screen)

// Form values: text everywhere (amount as decimal text, date as yyyy-MM-dd), checkboxes as true / false
export type BankReceiptFormValues = {
  voucherDate: string;
  airline: string;
  // Sale / Payment from credit card co. / Wire transfer
  receiptType: string;
  batchNumber: string;
  particulars: string;
  remarks: string;
  // Instrument: type (Cheque ...) and its number
  instrumentType: string;
  instrumentNumber: string;
  chequeMicr: string;
  chequeDate: string;
  drawnOn: string;
  clearingType: string;
  debitAccount: string;
  creditAccount: string;
  amount: string;
  adjustAmount: string;
  bankCharges: string;
  description: string;
  address: boolean;
  knockOff: boolean;
  interBranchKnockOff: boolean;
  chargeSlipKnockOff: boolean;
};

// Body for the backend (generated numbers and on-screen totals are not sent)
export type BankReceiptRequest = Partial<BankReceiptFormValues>;

// 201 Created
export type BankReceiptResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type BankReceiptPayload = { operation: "CREATE"; data: BankReceiptRequest };

export type BankReceiptLookups = { airlines: SelectLookup; banks: SelectLookup; accounts: SearchLookup };
