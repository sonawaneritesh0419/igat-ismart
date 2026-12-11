import type { SearchLookup, SelectLookup } from "@/shared/types";

// Charge slip: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type ChargeSlipFormValues = {
  voucherDate: string;
  airline: string;
  approvalTakenBy: string;
  approvalCode: string;
  creditCardAccount: string;
  chargeSlipNumber: string;
  chargeType: string;
  cardReferenceMasked: string;
  particulars: string;
  remarks: string;
  debitAccount: string;
  creditAccount: string;
  amount: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type ChargeSlipRequest = Partial<ChargeSlipFormValues>;

// 201 Created
export type ChargeSlipResponse = { documentNumber: string };

export type ChargeSlipLookups = { airlines: SelectLookup; employees: SelectLookup; accounts: SearchLookup };
