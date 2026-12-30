import { pageMetaFromRoute } from "@/shared/components/common";
import { todayApiDate } from "@/shared/utils";
import type { CashReceiptFormValues } from "../types/cashReceipt.types";

export const ROUTE_ID = "airlines.cash-receipt";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "cash-receipt-form";

// Type radio (old screen: Imprest / Sale, Sale selected)
export const TYPE_OPTIONS = [
  { value: "IMPREST", label: "Imprest" },
  { value: "SALE", label: "Sale" },
];

// Debit account filled by default on the old screen
export const CASH_ACCOUNT = { value: "152000", label: "152000 - Cash Account" };

export const defaultValues: CashReceiptFormValues = {
  voucherDate: todayApiDate(),
  airline: "",
  type: "SALE",
  particulars: "",
  remarks: "",
  debitAccount: CASH_ACCOUNT.value,
  employee: "",
  creditAccount: "",
  amount: "",
  panNumber: "",
  form60Received: false,
  address: false,
  knockOff: false,
  interBranchKnockOff: false,
};
