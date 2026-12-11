// SUN codes: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type SunCodesFormValues = {
  walkInHandlingCode: string;
  tds194HCode: string;
  airlineSubsidiaryCode: string;
  airlineControlCode: string;
  saleServiceCode: string;
  refundServiceCode: string;
  voidServiceCode: string;
  agentHandlingCode: string;
  iataCommissionCode: string;
  orCommissionCode: string;
  gsaCommissionCode: string;
  cargoIataCode: string;
  cargoGsaCode: string;
  cargoIncentiveReceivable: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type SunCodesRequest = Partial<SunCodesFormValues>;

// 201 Created
export type SunCodesResponse = { documentNumber: string };
