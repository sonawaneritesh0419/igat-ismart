// Cargo rate types: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type CargoRateTypesFormValues = {
  general: boolean;
  minimum: boolean;
  highDensity: boolean;
  qRate: boolean;
  mustRide: boolean;
  valuable: boolean;
  perishable: boolean;
  dangerousGoods: boolean;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type CargoRateTypesRequest = Partial<CargoRateTypesFormValues>;

// 201 Created
export type CargoRateTypesResponse = { documentNumber: string };
