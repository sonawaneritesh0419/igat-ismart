import type { SelectLookup } from "@/shared/types";

// Debtor creation: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type DebtorCreationFormValues = {
  type: string;
  iataCode: string;
  groupCode: string;
  location: string;
  pan: string;
  agentActivity: string;
  name: string;
  address: string;
  city: string;
  pincode: string;
  email: string;
  contactPerson: string;
  designation: string;
  telephone: string;
  mobile: string;
  openingBalance: string;
  creditLimit: string;
  creditPeriod: string;
  handling: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type DebtorCreationRequest = Partial<DebtorCreationFormValues>;

// 201 Created
export type DebtorCreationResponse = { documentNumber: string };

export type DebtorCreationLookups = { locations: SelectLookup };
