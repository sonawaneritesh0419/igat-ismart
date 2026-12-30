import type { SearchLookup, SelectLookup } from "@/shared/types";

// Short and excess: form and API types (fields follow the old system screen)

// Form values: text everywhere (amount as decimal text, date as yyyy-MM-dd), checkboxes as true / false
export type ShortAndExcessFormValues = {
  voucherDate: string;
  // Write off: debit balances / credit balances
  writeOff: string;
  particulars: string;
  debitAccount: string;
  creditAccount: string;
  knockOff: boolean;
  amount: string;
  costCentre: string;
};

// Body for the backend (generated numbers and on-screen totals are not sent)
export type ShortAndExcessRequest = Partial<ShortAndExcessFormValues>;

// 201 Created
export type ShortAndExcessResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type ShortAndExcessPayload = { operation: "CREATE"; data: ShortAndExcessRequest };

export type ShortAndExcessLookups = { accounts: SearchLookup; costCentres: SelectLookup };
