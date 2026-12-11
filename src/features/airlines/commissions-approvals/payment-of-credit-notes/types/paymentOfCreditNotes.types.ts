import type { SelectLookup } from "@/shared/types";

// Payment of credit notes: form aani API che types (doc section 6)

// Server kadun aaleli ek ol
export type PaymentOfCreditNotesLine = { id: string; airline: string; agent: string; ticketNumber: string; creditNote: string; date: string; amount: string; location: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type PaymentOfCreditNotesFormValues = {
  sortBy: string;
  bankAccount: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type PaymentOfCreditNotesRequest = Partial<PaymentOfCreditNotesFormValues> & { items?: string[] };

// 201 Created
export type PaymentOfCreditNotesResponse = { documentNumber: string };

// "Get details" cha response
export type PaymentOfCreditNotesDetails = { values?: Partial<PaymentOfCreditNotesFormValues>; rows?: PaymentOfCreditNotesLine[] };

export type PaymentOfCreditNotesLookups = { banks: SelectLookup };
