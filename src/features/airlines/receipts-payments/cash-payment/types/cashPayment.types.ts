import type { SearchLookup, SelectLookup } from "@/shared/types";

// Cash payment: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type CashPaymentFormValues = {
  voucherDate: string;
  type: string;
  particulars: string;
  remarks: string;
  debitAccount: string;
  employee: string;
  creditAccount: string;
  amount: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type CashPaymentRequest = Partial<CashPaymentFormValues>;

// 201 Created
export type CashPaymentResponse = { documentNumber: string };

export type CashPaymentLookups = { accounts: SearchLookup; employees: SelectLookup };
