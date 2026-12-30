import type { SearchLookup } from "@/shared/types";

// Charge slip decline: form and API types (fields follow the old system screen)

// Form values: text everywhere (amount as decimal text, date as yyyy-MM-dd), checkboxes as true / false
export type ChargeSlipDeclineFormValues = {
  voucherDate: string;
  // Search fields for "Get details"
  chargeSlipNumber: string;
  type: string;
  // Filled by "Get details" (shown read-only)
  validUpto: string;
  debtor: string;
  cardReferenceMasked: string;
  approvalCode: string;
  approvalTakenBy: string;
  amount: string;
};

// Body for the backend (generated numbers and on-screen totals are not sent)
export type ChargeSlipDeclineRequest = Partial<ChargeSlipDeclineFormValues>;

// 201 Created
export type ChargeSlipDeclineResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type ChargeSlipDeclinePayload = { operation: "CREATE"; data: ChargeSlipDeclineRequest };

// "Get details" response
export type ChargeSlipDeclineDetails = { values?: Partial<ChargeSlipDeclineFormValues> & Record<string, unknown> };

export type ChargeSlipDeclineLookups = { agents: SearchLookup };
