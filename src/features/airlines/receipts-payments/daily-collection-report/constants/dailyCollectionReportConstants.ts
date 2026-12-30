import { pageMetaFromRoute } from "@/shared/components/common";
import { todayApiDate } from "@/shared/utils";
import type { DailyCollectionReportFilters } from "../types/dailyCollectionReport.types";

export const ROUTE_ID = "airlines.daily-collection-report";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// Type radio (old screen: Cash / Cheque / Credit card)
export const PAYMENT_TYPE_OPTIONS = [
  { value: "CASH", label: "Cash" },
  { value: "CHEQUE", label: "Cheque" },
  { value: "CREDIT_CARD", label: "Credit card" },
];

export const defaultFilters: DailyCollectionReportFilters = {
  date: todayApiDate(),
  location: "",
  user: "",
  paymentType: "",
  allUsers: false,
};
