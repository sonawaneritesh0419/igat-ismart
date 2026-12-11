import type { SearchLookup, SelectLookup } from "@/shared/types";

// Parametric setup: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type ParametricSetupFormValues = {
  processCentre: string;
  accountingCentre: string;
  sunGlCodes: string;
  bankAccounts: string[];
  creditCardCompany: string;
  expenseAccounts: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type ParametricSetupRequest = Partial<ParametricSetupFormValues>;

// 201 Created
export type ParametricSetupResponse = { documentNumber: string };

export type ParametricSetupLookups = { locations: SelectLookup; banks: SelectLookup; accounts: SearchLookup };
