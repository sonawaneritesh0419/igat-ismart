import type { SearchLookup } from "@/shared/types";

// MCO credit note: form and API types (fields follow the old system screen)

// Form values: text everywhere (amount as decimal text, date as yyyy-MM-dd), checkboxes as true / false
export type McoCreditNoteFormValues = {
  date: string;
  // MCO issued in India / outside
  mcoType: string;
  mcoNumber: string;
  ctrlNumber: string;
  debtor: string;
  title: string;
  surname: string;
  middleName: string;
  firstName: string;
  ticketNumber: string;
  ncfa: string;
  mcoFare: string;
  mcoTax: string;
  handling: string;
  // Calculated on screen (not sent)
  netCredit: string;
  iataCommission: string;
  psrRemarks: string;
  address: boolean;
};

// Body for the backend (generated numbers and on-screen totals are not sent)
export type McoCreditNoteRequest = Partial<Omit<McoCreditNoteFormValues, "netCredit">>;

// 201 Created
export type McoCreditNoteResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type McoCreditNotePayload = { operation: "CREATE"; data: McoCreditNoteRequest };

export type McoCreditNoteLookups = { agents: SearchLookup };
