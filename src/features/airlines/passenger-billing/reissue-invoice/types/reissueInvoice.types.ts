import type { SearchLookup, SelectLookup } from "@/shared/types";

// Reissue invoice: form aani API che types (doc section 6)

// Ek ol (line item)
export type ReissueInvoiceLine = { oldTicketNumber: string; couponNumber: string; sector: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type ReissueInvoiceFormValues = {
  date: string;
  originalTicketNumber: string;
  airline: string;
  ticketType: string;
  debtor: string;
  passengerName: string;
  mcoNumber: string;
  fare: string;
  tax: string;
  additionalFare: string;
  additionalTax: string;
  remarks: string;
  lines: ReissueInvoiceLine[];
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type ReissueInvoiceRequest = Partial<ReissueInvoiceFormValues>;

// 201 Created
export type ReissueInvoiceResponse = { documentNumber: string };

export type ReissueInvoiceLookups = { airlines: SelectLookup; agents: SearchLookup };
