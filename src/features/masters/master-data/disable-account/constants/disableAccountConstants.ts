import { pageMetaFromRoute } from "@/shared/components/common";
import type { DisableAccountFormValues } from "../types/disableAccount.types";

export const ROUTE_ID = "masters.disable-account";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the disable account master data.");

export const FORM_ID = "disable-account-form";

export const defaultValues: DisableAccountFormValues = {
  debtor: "",
  pan: "",
  location: "",
  address: "",
  addressLine2: "",
  city: "",
  pincode: "",
  cokCode: "",
  ccjCode: "",
  bomCode: "",
  trvCode: "",
  gstin: "",
  accountDisabled: false,
  sez: false,
};

// Keys of this form: "Get details" fills only these (other keys from the server are ignored)
export const FORM_KEYS = Object.keys(defaultValues) as (keyof DisableAccountFormValues)[];
