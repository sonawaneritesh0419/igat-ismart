// Payment of agent credit notes: form aani API che types (doc section 6)

// Server kadun aaleli ek ol
export type PaymentOfAgentCreditNotesLine = { id: string; agent: string; creditNote: string; date: string; amount: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type PaymentOfAgentCreditNotesFormValues = {
  sortBy: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type PaymentOfAgentCreditNotesRequest = Partial<PaymentOfAgentCreditNotesFormValues> & { items?: string[] };

// 201 Created
export type PaymentOfAgentCreditNotesResponse = { documentNumber: string };

// "Get details" cha response
export type PaymentOfAgentCreditNotesDetails = { values?: Partial<PaymentOfAgentCreditNotesFormValues>; rows?: PaymentOfAgentCreditNotesLine[] };
