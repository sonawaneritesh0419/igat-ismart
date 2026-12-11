import { pageMetaFromRoute, type GridColumn } from "@/shared/components/common";
import type { TicketDetailsFormValues, TicketDetailsLine } from "../types/ticketDetails.types";

export const ROUTE_ID = "airlines.ticket-details";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "ticket-details-form";

// Line items che columns
export const gridColumns: GridColumn[] = [
  { name: "from", header: "From", type: "text" },
  { name: "to", header: "To", type: "text" },
  { name: "class", header: "Class", type: "text" },
  { name: "airline", header: "Airline", type: "text" },
  { name: "flightNumber", header: "Flight number", type: "text" },
  { name: "date", header: "Date", type: "date" },
  { name: "stopover", header: "Stopover", type: "text" },
];

export const emptyLine: TicketDetailsLine = { from: "", to: "", class: "", airline: "", flightNumber: "", date: "", stopover: "" };

export const defaultValues: TicketDetailsFormValues = {
  passengerName: "",
  ticketNumber: "",
  pnr: "",
  airline: "",
  dateOfIssue: "",
  costCentre: "",
  fare: "",
  nonCommissionableFare: "",
  tax: "",
  airlineGst: "",
  netValue: "",
  lines: [emptyLine, emptyLine, emptyLine],
};
