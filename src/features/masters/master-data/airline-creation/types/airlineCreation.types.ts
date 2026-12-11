// Airline creation: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type AirlineCreationFormValues = {
  name: string;
  airlineCode: string;
  ticketPrefix: string;
  passengerCheckDigit: string;
  cargoCheckDigit: string;
  status: string;
  gsaCode: string;
  address: string;
  contactPerson: string;
  email: string;
  telephone: string;
  passengerIata: string;
  viaa: string;
  gsaCommission: string;
  cargoIata: string;
  cargoGsaCommission: string;
  otherCommission: string;
  voidCharges: string;
  ptaCharges: string;
  reissueCharges: string;
  taxes: boolean;
  sunGlCodes: boolean;
  psrReporting: boolean;
  cargoRateTypes: boolean;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type AirlineCreationRequest = Partial<AirlineCreationFormValues>;

// 201 Created
export type AirlineCreationResponse = { documentNumber: string };
