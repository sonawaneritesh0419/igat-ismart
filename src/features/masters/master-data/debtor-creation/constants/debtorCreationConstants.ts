import { pageMetaFromRoute } from "@/shared/components/common";
import type { DebtorCreationFormValues } from "../types/debtorCreation.types";

export const ROUTE_ID = "masters.debtor-creation";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the debtor creation master data.");

export const FORM_ID = "debtor-creation-form";

// Type dropdown. "Agent NON IATA" is the old system default; the full list is to be confirmed.
export const TYPE_OPTIONS = [
  { value: "AGENT_IATA", label: "Agent IATA" },
  { value: "AGENT_NON_IATA", label: "Agent NON IATA" },
  { value: "CORPORATE", label: "Corporate" },
  { value: "WALK_IN", label: "Walk-in" },
];

// Agent activity radio buttons
export const AGENT_ACTIVITY_OPTIONS = [
  { value: "AIRLINES", label: "Airline" },
  { value: "CARGO", label: "Cargo" },
  { value: "BOTH", label: "Both (airline and cargo)" },
];

// Credit period dropdown. "Monthly" is the old system default; the full list is to be confirmed.
export const CREDIT_PERIOD_OPTIONS = [
  { value: "MONTHLY", label: "Monthly" },
  { value: "FORTNIGHTLY", label: "Fortnightly" },
  { value: "WEEKLY", label: "Weekly" },
];

// Handling for Pax: radio buttons
export const PAX_HANDLING_OPTIONS = [
  { value: "AIRLINE_WISE", label: "Airline wise" },
  { value: "PERCENT_OF_COMMISSION", label: "% of commission" },
];

export const defaultValues: DebtorCreationFormValues = {
  type: "AGENT_NON_IATA",
  iataCode: "",
  interGroup: "",
  interGroupLine2: "",
  groupCode: "",
  groupCodeLine2: "",
  location: "",
  pan: "",
  nonCompany: false,
  agentActivity: "",
  name: "",
  address: "",
  addressLine2: "",
  city: "",
  pincode: "",
  email: "",
  changeAddressAtBilling: false,
  contactPerson: "",
  designation: "",
  telephoneResidence: "",
  telephone: "",
  mobile: "",
  telephoneAlternate: "",
  openingBalance: "",
  creditLimit: "",
  creditPeriod: "MONTHLY",
  creditDay: "",
  form16Tds: "",
  form16TdsLine2: "",
  // The old system ticks this box by default
  serviceTaxApplicable: true,
  cargoVoid: "",
  tdsSlabs: false,
  paxHandling: "",
  handling: "",
  cruisePrincipleWise: false,
  cruiseSellingAgent: false,
  bankName: "",
  bankBranch: "",
  bankSortingCode: "",
  bankAccountNo: "",
};
