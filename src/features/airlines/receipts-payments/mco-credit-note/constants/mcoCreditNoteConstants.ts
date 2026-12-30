import { pageMetaFromRoute } from "@/shared/components/common";
import { todayApiDate } from "@/shared/utils";
import type { McoCreditNoteFormValues } from "../types/mcoCreditNote.types";

export const ROUTE_ID = "airlines.mco-credit-note";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "mco-credit-note-form";

// Type of MCO radio (old screen: Issued in India selected)
export const MCO_TYPE_OPTIONS = [
  { value: "INDIA", label: "MCO issued in India" },
  { value: "OUTSIDE", label: "MCO issued outside" },
];

export const defaultValues: McoCreditNoteFormValues = {
  date: todayApiDate(),
  mcoType: "INDIA",
  mcoNumber: "",
  ctrlNumber: "",
  debtor: "",
  title: "",
  surname: "",
  middleName: "",
  firstName: "",
  ticketNumber: "",
  ncfa: "",
  mcoFare: "",
  mcoTax: "",
  handling: "",
  netCredit: "",
  iataCommission: "",
  psrRemarks: "",
  address: false,
};
