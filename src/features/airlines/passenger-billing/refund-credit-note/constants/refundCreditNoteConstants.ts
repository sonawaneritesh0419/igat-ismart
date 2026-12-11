import { pageMetaFromRoute, type GridColumn } from "@/shared/components/common";
import type { RefundCreditNoteFormValues, RefundCreditNoteLine } from "../types/refundCreditNote.types";

export const ROUTE_ID = "airlines.refund-credit-note";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "refund-credit-note-form";

// Line items che columns
export const gridColumns: GridColumn[] = [
  { name: "coupon", header: "Coupon", type: "text" },
  { name: "from", header: "From", type: "text" },
  { name: "to", header: "To", type: "text" },
  { name: "class", header: "Class", type: "text" },
  { name: "airline", header: "Airline", type: "text" },
  { name: "flight", header: "Flight", type: "text" },
];

export const emptyLine: RefundCreditNoteLine = { coupon: "", from: "", to: "", class: "", airline: "", flight: "" };

export const defaultValues: RefundCreditNoteFormValues = {
  date: "",
  ticketNumber: "",
  tourCode: "",
  originalInvoice: "",
  debtor: "",
  passengerName: "",
  fare: "",
  commission: "",
  tax: "",
  refundCharges: "",
  netRefund: "",
  lines: [emptyLine, emptyLine, emptyLine],
};
