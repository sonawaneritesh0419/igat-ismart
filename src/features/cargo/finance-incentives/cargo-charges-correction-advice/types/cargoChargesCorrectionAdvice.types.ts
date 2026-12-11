import type { SearchLookup } from "@/shared/types";

// Cargo charges correction advice: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type CargoChargesCorrectionAdviceFormValues = {
  date: string;
  type: string;
  particulars: string;
  awbNumber: string;
  debitAccount: string;
  creditAccount: string;
  amount: string;
  cgst: string;
  sgst: string;
  igst: string;
  totalAmount: string;
  receiptType: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type CargoChargesCorrectionAdviceRequest = Partial<Omit<CargoChargesCorrectionAdviceFormValues, "totalAmount">>;

// 201 Created
export type CargoChargesCorrectionAdviceResponse = { documentNumber: string };

export type CargoChargesCorrectionAdviceLookups = { accounts: SearchLookup };
