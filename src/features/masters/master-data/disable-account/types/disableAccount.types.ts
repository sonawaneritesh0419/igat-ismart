import type { SearchLookup } from "@/shared/types";

// Disable account: form and API types

// Form values. Text fields are filled by "Get details"; the user changes the account status / SEZ.
export type DisableAccountFormValues = {
  debtor: string;
  pan: string;
  location: string;
  address: string;
  addressLine2: string;
  city: string;
  pincode: string;
  // City-wise codes from the old screen (COK, CCJ, BOM, TRV)
  cokCode: string;
  ccjCode: string;
  bomCode: string;
  trvCode: string;
  gstin: string;
  // Old screen: "Account Status" checkbox ("Click checkbox to change the account status")
  accountDisabled: boolean;
  sez: boolean;
};

// Body for the backend
export type DisableAccountRequest = Partial<DisableAccountFormValues>;

// 201 Created
export type DisableAccountResponse = { documentNumber: string };

// "Get details" response
export type DisableAccountDetails = { values?: Partial<DisableAccountFormValues> & Record<string, unknown> };

// Complete payload printed after a successful save (ready for the future API)
export type DisableAccountPayload = { operation: "UPDATE"; data: DisableAccountRequest };

export type DisableAccountLookups = { agents: SearchLookup };
