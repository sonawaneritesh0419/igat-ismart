import type { SearchLookup, SelectLookup } from "@/shared/types";

// Cash payment: form and API types (fields follow the old system screen)

// Form values: text everywhere (amount as decimal text, date as yyyy-MM-dd), checkboxes as true / false
export type CashPaymentFormValues = {
  voucherDate: string;
  // Imprest / Expense
  type: string;
  particulars: string;
  remarks: string;
  debitAccount: string;
  employee: string;
  creditAccount: string;
  amount: string;
};

// Body for the backend (generated numbers and on-screen totals are not sent)
export type CashPaymentRequest = Partial<CashPaymentFormValues>;

// 201 Created
export type CashPaymentResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type CashPaymentPayload = { operation: "CREATE"; data: CashPaymentRequest };

export type CashPaymentLookups = { accounts: SearchLookup; employees: SelectLookup };
