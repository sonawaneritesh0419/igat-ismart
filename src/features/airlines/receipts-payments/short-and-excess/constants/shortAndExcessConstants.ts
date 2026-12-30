import { pageMetaFromRoute } from "@/shared/components/common";
import { todayApiDate } from "@/shared/utils";
import type { ShortAndExcessFormValues } from "../types/shortAndExcess.types";

export const ROUTE_ID = "airlines.short-and-excess";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "short-and-excess-form";

// Write off radio (old screen: Debit balances selected)
export const WRITE_OFF_OPTIONS = [
  { value: "DEBIT_BALANCES", label: "Debit balances" },
  { value: "CREDIT_BALANCES", label: "Credit balances" },
];

// Debit account filled by default on the old screen
export const SHORT_AND_EXCESS_ACCOUNT = { value: "412071", label: "412071 - Short and excess" };

export const defaultValues: ShortAndExcessFormValues = {
  voucherDate: todayApiDate(),
  writeOff: "DEBIT_BALANCES",
  particulars: "",
  debitAccount: SHORT_AND_EXCESS_ACCOUNT.value,
  creditAccount: "",
  knockOff: false,
  amount: "",
  costCentre: "",
};
