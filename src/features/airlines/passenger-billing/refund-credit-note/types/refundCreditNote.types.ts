import type { SearchLookup } from "@/shared/types";

// Refund / credit note: form aani API che types (doc section 6)

// Ek ol (line item)
export type RefundCreditNoteLine = { coupon: string; from: string; to: string; class: string; airline: string; flight: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type RefundCreditNoteFormValues = {
  date: string;
  ticketNumber: string;
  tourCode: string;
  originalInvoice: string;
  debtor: string;
  passengerName: string;
  fare: string;
  commission: string;
  tax: string;
  refundCharges: string;
  netRefund: string;
  lines: RefundCreditNoteLine[];
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type RefundCreditNoteRequest = Partial<Omit<RefundCreditNoteFormValues, "netRefund">>;

// 201 Created
export type RefundCreditNoteResponse = { documentNumber: string };

// "Get details" cha response
export type RefundCreditNoteDetails = { values?: Partial<RefundCreditNoteFormValues>; rows?: RefundCreditNoteLine[] };

export type RefundCreditNoteLookups = { agents: SearchLookup };
