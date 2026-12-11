// Ticket inventory receipt (legacy): form aani API che types (doc section 10 udaharan)

export type ReceiptMode = "MANUAL" | "AUTOMATED";

// Form madhil values (sagle text; file = File kiva null)
export type TicketInventoryReceiptFormValues = {
  mode: ReceiptMode | "";
  stockType: string;
  file: File | null;
  receiptDate: string; // year-month-day
  coupon: string; // optional
  airlineCode: string;
  prefix: string;
  seriesFrom: string;
  seriesTo: string;
};

// Server cha uttar
export type TicketInventoryReceiptResponse = {
  receiptNumber: string;
  total: number;
};

// Ya session madhe save kelele receipts (table sathi)
export type ReceivedStockRow = {
  receiptNumber: string;
  receiptDate: string;
  airlineCode: string;
  prefix: string;
  seriesFrom: string;
  seriesTo: string;
  total: number;
};
