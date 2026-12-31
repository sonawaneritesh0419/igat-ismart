import type { SelectLookup } from "@/shared/types";

// Payment of credit notes: form and API types (fields follow the old system screen)

// One row returned by "Get details"
export type PaymentOfCreditNotesLine = { id: string; airline: string; agent: string; ticketNumber: string; paxName: string; creditNote: string; date: string; amount: string; location: string };

// Form values (all text; dates as yyyy-MM-dd)
export type PaymentOfCreditNotesFormValues = {
  sortBy: string;
  bankAccount: string;
};

// Body for the backend (form values + ids of the tagged rows)
export type PaymentOfCreditNotesRequest = Partial<PaymentOfCreditNotesFormValues> & { items?: string[] };

// 201 Created
export type PaymentOfCreditNotesResponse = { documentNumber: string };

// "Get details" response
export type PaymentOfCreditNotesDetails = { rows?: PaymentOfCreditNotesLine[] };

// Complete payload printed after a successful save (ready for the future API)
export type PaymentOfCreditNotesPayload = { operation: "CREATE"; data: PaymentOfCreditNotesRequest };

export type PaymentOfCreditNotesLookups = { banks: SelectLookup };
