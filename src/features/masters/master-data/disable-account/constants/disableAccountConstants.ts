import { pageMetaFromRoute } from "@/shared/components/common";
import type { DisableAccountFormValues } from "../types/disableAccount.types";

export const ROUTE_ID = "masters.disable-account";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the disable account master data.");

export const FORM_ID = "disable-account-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const TYPE_OPTIONS = [
  { value: "AGENT", label: "Agent" },
  { value: "CORPORATE", label: "Corporate" },
  { value: "WALK_IN", label: "Walk-in" },
];

export const defaultValues: DisableAccountFormValues = {
  debtor: "",
  type: "",
  location: "",
  address: "",
  city: "",
  pincode: "",
  pan: "",
  gstin: "",
  accountDisabled: false,
};
