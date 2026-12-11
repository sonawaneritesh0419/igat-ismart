import { pageMetaFromRoute } from "@/shared/components/common";
import type { TicketInventoryReceiptFormValues } from "../types/ticketInventoryReceipt.types";

export const ROUTE_ID = "airlines.ticket-inventory-receipt";

export const pageMeta = pageMetaFromRoute(
  ROUTE_ID,
  "Receive ticket stock manually or from a file. Legacy workflow: confirm retention before development.",
);

export const FORM_ID = "ticket-inventory-receipt-form";

export const MODE_OPTIONS = [
  { value: "MANUAL", label: "Manual" },
  { value: "AUTOMATED", label: "Automated (file)" },
];

// Proposed: backend kontya file chalatat te sangel (doc section 10, question 7)
export const ACCEPTED_FILE_TYPES = ".csv,.txt,.xlsx";

export const defaultValues: TicketInventoryReceiptFormValues = {
  mode: "MANUAL",
  stockType: "",
  file: null,
  receiptDate: "",
  coupon: "",
  airlineCode: "",
  prefix: "",
  seriesFrom: "",
  seriesTo: "",
};
