import { pageMetaFromRoute, type GridColumn } from "@/shared/components/common";
import type { ReissueInvoiceFormValues, ReissueInvoiceLine } from "../types/reissueInvoice.types";

export const ROUTE_ID = "airlines.reissue-invoice";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "reissue-invoice-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const TICKET_TYPE_OPTIONS = [
  { value: "E_TICKET", label: "E-ticket" },
  { value: "PAPER_TICKET", label: "Paper ticket" },
];

// Line items che columns
export const gridColumns: GridColumn[] = [
  { name: "oldTicketNumber", header: "Old ticket number", type: "text" },
  { name: "couponNumber", header: "Coupon number", type: "text" },
  { name: "sector", header: "Sector", type: "text" },
];

export const emptyLine: ReissueInvoiceLine = { oldTicketNumber: "", couponNumber: "", sector: "" };

export const defaultValues: ReissueInvoiceFormValues = {
  date: "",
  originalTicketNumber: "",
  airline: "",
  ticketType: "",
  debtor: "",
  passengerName: "",
  mcoNumber: "",
  fare: "",
  tax: "",
  additionalFare: "",
  additionalTax: "",
  remarks: "",
  lines: [emptyLine, emptyLine, emptyLine],
};
