import { pageMetaFromRoute } from "@/shared/components/common";
import type { IncentiveReceivableFormValues } from "../types/incentiveReceivable.types";

export const ROUTE_ID = "cargo.incentive-receivable";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the details, press Get details, then submit.");

export const FORM_ID = "incentive-receivable-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const DATE_TYPE_OPTIONS = [
  { value: "INVOICE_DATE", label: "Invoice date" },
  { value: "FLIGHT_DATE", label: "Flight date" },
];

export const defaultValues: IncentiveReceivableFormValues = {
  airline: "",
  dateType: "",
  fromDate: "",
  toDate: "",
};
