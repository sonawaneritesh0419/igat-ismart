import type { SelectLookup } from "@/shared/types";

// Pay-in slip: form and API types (fields follow the old system screen)

// Form values: text everywhere (amount as decimal text, date as yyyy-MM-dd), checkboxes as true / false
export type PayInSlipFormValues = {
  batchNumber: string;
  // Deposit: cash / cheques
  depositType: string;
  documentType: string;
  clearingType: string;
  bank: string;
  // Total from "Enter denominations" (cash deposit)
  amount: string;
  // Note value -> count (from "Enter denominations")
  denominations: Record<string, string>;
};

// Body for the backend (generated numbers and on-screen totals are not sent)
export type PayInSlipRequest = Partial<PayInSlipFormValues>;

// 201 Created
export type PayInSlipResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type PayInSlipPayload = { operation: "CREATE"; data: PayInSlipRequest };

export type PayInSlipLookups = { banks: SelectLookup };
