import { pageMetaFromRoute } from "@/shared/components/common";
import type { DailyCollectionReportFilters } from "../types/dailyCollectionReport.types";

export const ROUTE_ID = "airlines.daily-collection-report";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// Dropdown options (Proposed: backend kadun khari list yeil)
export const PAYMENT_TYPE_OPTIONS = [
  { value: "CASH", label: "Cash" },
  { value: "CHEQUE", label: "Cheque" },
  { value: "CARD", label: "Card" },
  { value: "NEFT_RTGS", label: "NEFT / RTGS" },
  { value: "UPI", label: "UPI" },
];

export const defaultFilters: DailyCollectionReportFilters = {
  date: "",
  location: "",
  user: "",
  paymentType: "",
  allUsers: false,
};
