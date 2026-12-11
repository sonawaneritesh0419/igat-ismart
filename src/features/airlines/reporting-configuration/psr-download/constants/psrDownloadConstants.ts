import { pageMetaFromRoute } from "@/shared/components/common";
import type { PsrDownloadFormValues } from "../types/psrDownload.types";

export const ROUTE_ID = "airlines.psr-download";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit.");

export const FORM_ID = "psr-download-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const FORTNIGHT_OPTIONS = [
  { value: "1", label: "1st fortnight" },
  { value: "2", label: "2nd fortnight" },
];
export const MONTH_OPTIONS = [
  { value: "2026-04", label: "Apr 2026" },
  { value: "2026-05", label: "May 2026" },
  { value: "2026-06", label: "Jun 2026" },
  { value: "2026-07", label: "Jul 2026" },
  { value: "2026-08", label: "Aug 2026" },
  { value: "2026-09", label: "Sep 2026" },
  { value: "2026-10", label: "Oct 2026" },
  { value: "2026-11", label: "Nov 2026" },
  { value: "2026-12", label: "Dec 2026" },
  { value: "2027-01", label: "Jan 2027" },
  { value: "2027-02", label: "Feb 2027" },
  { value: "2027-03", label: "Mar 2027" },
];
export const SALE_OR_REFUND_OPTIONS = [
  { value: "SALE", label: "Sale" },
  { value: "REFUND", label: "Refund" },
];

export const defaultValues: PsrDownloadFormValues = {
  airline: "",
  fortnight: "",
  month: "",
  saleOrRefund: "",
};
