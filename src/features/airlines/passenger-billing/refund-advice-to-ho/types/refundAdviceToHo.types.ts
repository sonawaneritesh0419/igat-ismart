// Refund advice to HO: form aani API che types (doc section 6)

// Server kadun aaleli ek ol
export type RefundAdviceToHoLine = { id: string; agent: string; airline: string; ticketNumber: string; passenger: string; creditNoteNumber: string; date: string; amount: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type RefundAdviceToHoFormValues = {
  sortBy: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type RefundAdviceToHoRequest = Partial<RefundAdviceToHoFormValues> & { items?: string[] };

// 201 Created
export type RefundAdviceToHoResponse = { documentNumber: string };

// "Get details" cha response
export type RefundAdviceToHoDetails = { values?: Partial<RefundAdviceToHoFormValues>; rows?: RefundAdviceToHoLine[] };
