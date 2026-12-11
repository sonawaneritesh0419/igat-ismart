import type { SearchLookup, SelectLookup } from "@/shared/types";

// Disable account: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type DisableAccountFormValues = {
  debtor: string;
  type: string;
  location: string;
  address: string;
  city: string;
  pincode: string;
  pan: string;
  gstin: string;
  accountDisabled: boolean;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type DisableAccountRequest = Partial<DisableAccountFormValues>;

// 201 Created
export type DisableAccountResponse = { documentNumber: string };

// "Get details" cha response
export type DisableAccountDetails = { values?: Partial<DisableAccountFormValues> };

export type DisableAccountLookups = { agents: SearchLookup; locations: SelectLookup };
