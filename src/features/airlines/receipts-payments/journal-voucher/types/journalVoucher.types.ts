import type { SearchLookup, SelectLookup } from "@/shared/types";

// Journal voucher: form and API types (fields follow the old system screen)

// Form values: text everywhere (amount as decimal text, date as yyyy-MM-dd), checkboxes as true / false
export type JournalVoucherFormValues = {
  voucherDate: string;
  particulars: string;
  debitAccount: string;
  creditAccount: string;
  amount: string;
  costCentre: string;
};

// Body for the backend (generated numbers and on-screen totals are not sent)
export type JournalVoucherRequest = Partial<JournalVoucherFormValues>;

// 201 Created
export type JournalVoucherResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type JournalVoucherPayload = { operation: "CREATE"; data: JournalVoucherRequest };

export type JournalVoucherLookups = { accounts: SearchLookup; costCentres: SelectLookup };
