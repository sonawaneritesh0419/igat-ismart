import type { SelectLookup } from "@/shared/types";

// Debtor creation: form and API types

// All form values are text (amounts and percentages as decimal text) or true / false for checkboxes
export type DebtorCreationFormValues = {
  // Debtor details
  type: string;
  iataCode: string;
  interGroup: string;
  interGroupLine2: string;
  groupCode: string;
  groupCodeLine2: string;
  location: string;
  pan: string;
  nonCompany: boolean;
  // "AIRLINES", "CARGO" or "BOTH"
  agentActivity: string;
  // Correspondence details
  name: string;
  address: string;
  addressLine2: string;
  city: string;
  pincode: string;
  email: string;
  changeAddressAtBilling: boolean;
  // Contact details
  contactPerson: string;
  designation: string;
  telephoneResidence: string;
  // Office telephone
  telephone: string;
  mobile: string;
  telephoneAlternate: string;
  // Accounts
  openingBalance: string;
  creditLimit: string;
  // "MONTHLY", "FORTNIGHTLY" or "WEEKLY"
  creditPeriod: string;
  creditDay: string;
  form16Tds: string;
  form16TdsLine2: string;
  serviceTaxApplicable: boolean;
  cargoVoid: string;
  tdsSlabs: boolean;
  // Handling: Pax ("AIRLINE_WISE" or "PERCENT_OF_COMMISSION")
  paxHandling: string;
  // Handling: Cargo (% on airlines proration)
  handling: string;
  // Handling: Cruise
  cruisePrincipleWise: boolean;
  cruiseSellingAgent: boolean;
  // Bank details (entered in the "Bank details" dialog)
  bankName: string;
  bankBranch: string;
  bankSortingCode: string;
  bankAccountNo: string;
};

// Values of the "Bank details" dialog
export type BankDetailsValues = Pick<DebtorCreationFormValues, "bankName" | "bankBranch" | "bankSortingCode" | "bankAccountNo">;

// Body sent to the backend: trimmed values, blank optional fields left out
export type DebtorCreationRequest = Partial<DebtorCreationFormValues>;

// 201 Created
export type DebtorCreationResponse = { documentNumber: string };

// Complete payload logged after a successful save (for future API integration)
export type DebtorCreationPayload = {
  operation: "CREATE";
  data: DebtorCreationRequest;
};

export type DebtorCreationLookups = { locations: SelectLookup };
