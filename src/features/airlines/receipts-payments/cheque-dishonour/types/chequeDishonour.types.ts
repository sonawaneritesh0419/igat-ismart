import type { SearchLookup, SelectLookup } from "@/shared/types";

// Cheque dishonour: form and API types (fields follow the old system screen)

// Form values: text everywhere (amount as decimal text, date as yyyy-MM-dd), checkboxes as true / false
export type ChequeDishonourFormValues = {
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
  payInSlipBatch: string;
  amount: string;
  // Entered by the user (0 by default); the total is calculated on screen
  bankCharges: string;
  igst: string;
  cgst: string;
  sgst: string;
};

// Body for the backend (generated numbers and on-screen totals are not sent)
export type ChequeDishonourRequest = Partial<ChequeDishonourFormValues>;

// 201 Created
export type ChequeDishonourResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type ChequeDishonourPayload = { operation: "CREATE"; data: ChequeDishonourRequest };

// "Get details" response
export type ChequeDishonourDetails = { values?: Partial<ChequeDishonourFormValues> & Record<string, unknown> };

export type ChequeDishonourLookups = { banks: SelectLookup; agents: SearchLookup };
