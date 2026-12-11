// Paid due to carrier: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type PaidDueToCarrierFormValues = {
  fuelSurchargeRate: string;
  securityChargeRate: string;
  xRayRate: string;
  weightBasis: string;
  minimumAwc: string;
  awcRate: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type PaidDueToCarrierRequest = Partial<PaidDueToCarrierFormValues>;

// 201 Created
export type PaidDueToCarrierResponse = { documentNumber: string };
