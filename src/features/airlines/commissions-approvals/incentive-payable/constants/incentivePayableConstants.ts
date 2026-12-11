import { pageMetaFromRoute } from "@/shared/components/common";
import type { IncentivePayableFormValues } from "../types/incentivePayable.types";

export const ROUTE_ID = "airlines.incentive-payable";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the details, press Get details, then submit.");

export const FORM_ID = "incentive-payable-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const DATE_TYPE_OPTIONS = [
  { value: "INVOICE_DATE", label: "Invoice date" },
  { value: "FLIGHT_DATE", label: "Flight date" },
];

export const defaultValues: IncentivePayableFormValues = {
  agent: "",
  location: "",
  airline: "",
  dateType: "",
  fromDate: "",
  toDate: "",
};
