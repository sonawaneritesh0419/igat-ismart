// Airline creation: form and API types

// All form values are text (amounts and percentages as decimal text) or true / false for checkboxes
export type AirlineCreationFormValues = {
  // Airline details
  name: string;
  airlineCode: string;
  ticketPrefix: string;
  gsaCode: string;
  // "INTERNATIONAL" or "DOMESTIC"
  status: string;
  // Airlines check digit
  passengerCheckDigit: string;
  cargoCheckDigit: string;
  // Contact
  address: string;
  addressLine2: string;
  contactPerson: string;
  email: string;
  telephone: string;
  // Commissions: Pax (%)
  passengerIata: string;
  // Shown as "Vusa" on the screen
  viaa: string;
  gsaCommission: string;
  vusaComponentsRequired: boolean;
  // Commissions: Cargo (%)
  cargoIata: string;
  // GSA commissions: Airlines
  cargoGsaCommission: string;
  // GSA commissions: Others
  otherCommission: string;
  // RM and PM (three lines each)
  rm1: string;
  rm2: string;
  rm3: string;
  pm1: string;
  pm2: string;
  pm3: string;
  // Charges
  voidChargesMandatory: boolean;
  voidCharges: string;
  ptaChargesMandatory: boolean;
  ptaCharges: string;
  cargoVoid: string;
  // Setup flags
  reissueCharges: boolean;
  tdsSlabs: boolean;
  taxes: boolean;
  sunGlCodes: boolean;
  spaLinking: boolean;
  psrReporting: boolean;
  // Cargo related flags
  dueCarrier: boolean;
  cargoRateTypes: boolean;
  sequentialAirwayReporting: boolean;
  csrReportingAsPerManifest: boolean;
};

// Body sent to the backend: trimmed values, blank optional fields left out
export type AirlineCreationRequest = Partial<AirlineCreationFormValues>;

// 201 Created
export type AirlineCreationResponse = { documentNumber: string };

// Complete payload logged after a successful save (for future API integration)
export type AirlineCreationPayload = {
  operation: "CREATE";
  data: AirlineCreationRequest;
};
