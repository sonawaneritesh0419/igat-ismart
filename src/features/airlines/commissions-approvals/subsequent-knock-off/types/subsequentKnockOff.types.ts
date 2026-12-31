import type { SearchLookup } from "@/shared/types";

// Subsequent knock off: form and API types (fields follow the old system screen)

// One row returned by "Get details"
export type SubsequentKnockOffLine = { id: string; documentNumber: string; date: string; amount: string; balance: string };

// Form values (all text; dates as yyyy-MM-dd)
export type SubsequentKnockOffFormValues = {
  agent: string;
  // Adjust debit with credit / adjust credit with debit
  adjustmentType: string;
  documentType: string;
  documentNumber: string;
};

// Body for the backend (form values + ids of the tagged rows)
export type SubsequentKnockOffRequest = Partial<SubsequentKnockOffFormValues> & { items?: string[] };

// 201 Created
export type SubsequentKnockOffResponse = { documentNumber: string };

// "Get details" response
export type SubsequentKnockOffDetails = { rows?: SubsequentKnockOffLine[] };

// Complete payload printed after a successful save (ready for the future API)
export type SubsequentKnockOffPayload = { operation: "CREATE"; data: SubsequentKnockOffRequest };

export type SubsequentKnockOffLookups = { agents: SearchLookup };
