import { pageMetaFromRoute } from "@/shared/components/common";
import type { McoCreditNoteFormValues } from "../types/mcoCreditNote.types";

export const ROUTE_ID = "airlines.mco-credit-note";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "mco-credit-note-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const MCO_TYPE_OPTIONS = [
  { value: "REFUND", label: "Refund" },
  { value: "REISSUE", label: "Reissue" },
  { value: "PENALTY", label: "Penalty" },
];

export const defaultValues: McoCreditNoteFormValues = {
  date: "",
  mcoType: "",
  mcoNumber: "",
  debtor: "",
  passengerName: "",
  ticketNumber: "",
  mcoFare: "",
  mcoTax: "",
  handling: "",
  netCredit: "",
  commission: "",
  remarks: "",
};
