import type { SearchLookup } from "@/shared/types";

// Charge slip decline: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type ChargeSlipDeclineFormValues = {
  voucherDate: string;
  chargeSlipNumber: string;
  type: string;
  debtor: string;
  cardReferenceMasked: string;
  approvalCode: string;
  amount: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type ChargeSlipDeclineRequest = Partial<ChargeSlipDeclineFormValues>;

// 201 Created
export type ChargeSlipDeclineResponse = { documentNumber: string };

// "Get details" cha response
export type ChargeSlipDeclineDetails = { values?: Partial<ChargeSlipDeclineFormValues> };

export type ChargeSlipDeclineLookups = { agents: SearchLookup };
