import { pageMetaFromRoute } from "@/shared/components/common";
import type { DebtorCreationFormValues } from "../types/debtorCreation.types";

export const ROUTE_ID = "masters.debtor-creation";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the debtor creation master data.");

export const FORM_ID = "debtor-creation-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const TYPE_OPTIONS = [
  { value: "AGENT", label: "Agent" },
  { value: "CORPORATE", label: "Corporate" },
  { value: "WALK_IN", label: "Walk-in" },
];
export const AGENT_ACTIVITY_OPTIONS = [
  { value: "AIRLINES", label: "Airlines" },
  { value: "CARGO", label: "Cargo" },
  { value: "BOTH", label: "Both" },
];

export const defaultValues: DebtorCreationFormValues = {
  type: "",
  iataCode: "",
  groupCode: "",
  location: "",
  pan: "",
  agentActivity: "",
  name: "",
  address: "",
  city: "",
  pincode: "",
  email: "",
  contactPerson: "",
  designation: "",
  telephone: "",
  mobile: "",
  openingBalance: "",
  creditLimit: "",
  creditPeriod: "",
  handling: "",
};
