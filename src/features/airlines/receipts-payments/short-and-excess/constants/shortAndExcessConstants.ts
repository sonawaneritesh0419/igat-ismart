import { pageMetaFromRoute } from "@/shared/components/common";
import type { ShortAndExcessFormValues } from "../types/shortAndExcess.types";

export const ROUTE_ID = "airlines.short-and-excess";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "short-and-excess-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const DEBIT_OR_CREDIT_BALANCE_OPTIONS = [
  { value: "DEBIT", label: "Debit" },
  { value: "CREDIT", label: "Credit" },
];

export const defaultValues: ShortAndExcessFormValues = {
  voucherDate: "",
  debitOrCreditBalance: "",
  particulars: "",
  debitAccount: "",
  creditAccount: "",
  amount: "",
  costCentre: "",
};
