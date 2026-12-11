import type { SearchLookup, SelectLookup } from "@/shared/types";

// Cash receipt: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type CashReceiptFormValues = {
  voucherDate: string;
  airline: string;
  type: string;
  particulars: string;
  remarks: string;
  debitAccount: string;
  employee: string;
  creditAccount: string;
  amount: string;
  payer: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type CashReceiptRequest = Partial<CashReceiptFormValues>;

// 201 Created
export type CashReceiptResponse = { documentNumber: string };

export type CashReceiptLookups = { airlines: SelectLookup; accounts: SearchLookup; employees: SelectLookup; agents: SearchLookup };
