import type { SelectLookup } from "@/shared/types";

// Fortnight incentive receivable rate: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type FortnightIncentiveReceivableRateFormValues = {
  airline: string;
  fortnight: string;
  month: string;
  ratePercent: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type FortnightIncentiveReceivableRateRequest = Partial<FortnightIncentiveReceivableRateFormValues>;

// 201 Created
export type FortnightIncentiveReceivableRateResponse = { documentNumber: string };

export type FortnightIncentiveReceivableRateLookups = { airlines: SelectLookup };
