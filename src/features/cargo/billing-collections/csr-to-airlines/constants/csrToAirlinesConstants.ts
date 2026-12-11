import { pageMetaFromRoute } from "@/shared/components/common";
import type { CsrToAirlinesFormValues } from "../types/csrToAirlines.types";

export const ROUTE_ID = "cargo.csr-to-airlines";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit.");

export const FORM_ID = "csr-to-airlines-form";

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
export const MANIFEST_DATE_BASIS_OPTIONS = [
  { value: "MANIFEST_DATE", label: "Manifest date" },
  { value: "ISSUE_DATE", label: "Issue date" },
];
export const PREPAID_OR_COLLECT_OPTIONS = [
  { value: "PREPAID", label: "Prepaid" },
  { value: "COLLECT", label: "Collect" },
];
export const GSA_OPTION_OPTIONS = [
  { value: "WITH_GSA", label: "With GSA" },
  { value: "WITHOUT_GSA", label: "Without GSA" },
];

export const defaultValues: CsrToAirlinesFormValues = {
  airline: "",
  location: "",
  fortnight: "",
  month: "",
  manifestDateBasis: "",
  prepaidOrCollect: "",
  gsaOption: "",
};
