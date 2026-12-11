import { pageMetaFromRoute } from "@/shared/components/common";
import type { CashPaymentFormValues } from "../types/cashPayment.types";

export const ROUTE_ID = "airlines.cash-payment";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "cash-payment-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const TYPE_OPTIONS = [
  { value: "EXPENSE", label: "Expense" },
  { value: "REFUND", label: "Refund" },
  { value: "OTHER", label: "Other" },
];

export const defaultValues: CashPaymentFormValues = {
  voucherDate: "",
  type: "",
  particulars: "",
  remarks: "",
  debitAccount: "",
  employee: "",
  creditAccount: "",
  amount: "",
};
