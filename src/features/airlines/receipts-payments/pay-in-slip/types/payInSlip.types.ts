import type { SelectLookup } from "@/shared/types";

// Pay-in slip: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type PayInSlipFormValues = {
  batchNumber: string;
  depositType: string;
  documentType: string;
  clearingType: string;
  bank: string;
  amount: string;
  // Note -> sankhya (Enter denomination)
  denominations: Record<string, string>;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type PayInSlipRequest = Partial<PayInSlipFormValues>;

// 201 Created
export type PayInSlipResponse = { documentNumber: string };

export type PayInSlipLookups = { banks: SelectLookup };
