import type { SearchLookup, SelectLookup } from "@/shared/types";

// Cheque return: form and API types (fields follow the old system screen)

// Form values: text everywhere (amount as decimal text, date as yyyy-MM-dd), checkboxes as true / false
export type ChequeReturnFormValues = {
  voucherDate: string;
  // Search fields for "Get details"
  chequeMicr: string;
  chequeNumber: string;
  // Filled by "Get details" (shown read-only)
  bankReceiptNumber: string;
  bankReceiptDate: string;
  chequeDate: string;
  drawnOn: string;
  debtor: string;
  amount: string;
};

// Body for the backend (generated numbers and on-screen totals are not sent)
export type ChequeReturnRequest = Partial<ChequeReturnFormValues>;

// 201 Created
export type ChequeReturnResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type ChequeReturnPayload = { operation: "CREATE"; data: ChequeReturnRequest };

// "Get details" response
export type ChequeReturnDetails = { values?: Partial<ChequeReturnFormValues> & Record<string, unknown> };

export type ChequeReturnLookups = { banks: SelectLookup; agents: SearchLookup };
