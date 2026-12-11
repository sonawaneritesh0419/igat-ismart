import type { SearchLookup, SelectLookup } from "@/shared/types";

// Short and excess: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type ShortAndExcessFormValues = {
  voucherDate: string;
  debitOrCreditBalance: string;
  particulars: string;
  debitAccount: string;
  creditAccount: string;
  amount: string;
  costCentre: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type ShortAndExcessRequest = Partial<ShortAndExcessFormValues>;

// 201 Created
export type ShortAndExcessResponse = { documentNumber: string };

export type ShortAndExcessLookups = { accounts: SearchLookup; costCentres: SelectLookup };
