import type { SearchLookup } from "@/shared/types";

// MCO credit note: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type McoCreditNoteFormValues = {
  date: string;
  mcoType: string;
  mcoNumber: string;
  debtor: string;
  passengerName: string;
  ticketNumber: string;
  mcoFare: string;
  mcoTax: string;
  handling: string;
  netCredit: string;
  commission: string;
  remarks: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type McoCreditNoteRequest = Partial<Omit<McoCreditNoteFormValues, "netCredit">>;

// 201 Created
export type McoCreditNoteResponse = { documentNumber: string };

export type McoCreditNoteLookups = { agents: SearchLookup };
