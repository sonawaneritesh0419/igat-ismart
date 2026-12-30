import { pageMetaFromRoute } from "@/shared/components/common";
import { todayApiDate } from "@/shared/utils";
import type { CashPaymentFormValues } from "../types/cashPayment.types";

export const ROUTE_ID = "airlines.cash-payment";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "cash-payment-form";

// Type radio (old screen: Imprest selected)
export const TYPE_OPTIONS = [
  { value: "IMPREST", label: "Imprest" },
  { value: "EXPENSE", label: "Expense" },
];

// Accounts filled by default on the old screen
export const IMPREST_CONTROL_ACCOUNT = { value: "0", label: "0 - Imprest Control" };
export const CASH_ACCOUNT = { value: "152000", label: "152000 - Cash Account" };

export const defaultValues: CashPaymentFormValues = {
  voucherDate: todayApiDate(),
  type: "IMPREST",
  particulars: "",
  remarks: "",
  debitAccount: IMPREST_CONTROL_ACCOUNT.value,
  employee: "",
  creditAccount: CASH_ACCOUNT.value,
  amount: "",
};
