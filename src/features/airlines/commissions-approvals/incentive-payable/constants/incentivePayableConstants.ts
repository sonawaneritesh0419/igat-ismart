import { pageMetaFromRoute } from "@/shared/components/common";
import type { IncentivePayableFormValues } from "../types/incentivePayable.types";

export const ROUTE_ID = "airlines.incentive-payable";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the details, press Get details, then submit.");

export const FORM_ID = "incentive-payable-form";

// Type of date radio (old screen: Date of issue selected)
export const DATE_TYPE_OPTIONS = [
  { value: "DATE_OF_ISSUE", label: "Date of issue" },
  { value: "DATE_OF_DOCUMENT", label: "Date of document" },
];

// Red note on the old screen
export const INCENTIVE_NOTE = "System shall not consider VOID / Cost Center / Penalty and Zero Value tickets for Incentive Payable";

export const defaultValues: IncentivePayableFormValues = {
  agent: "",
  location: "",
  airline: "",
  dateType: "DATE_OF_ISSUE",
  fromDate: "",
  toDate: "",
};
