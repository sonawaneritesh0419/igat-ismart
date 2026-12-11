import { pageMetaFromRoute } from "@/shared/components/common";
import type { CashReceiptFormValues } from "../types/cashReceipt.types";

export const ROUTE_ID = "airlines.cash-receipt";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "cash-receipt-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const TYPE_OPTIONS = [
  { value: "ADVANCE", label: "Advance" },
  { value: "AGAINST_INVOICE", label: "Against invoice" },
  { value: "OTHER", label: "Other" },
];

export const defaultValues: CashReceiptFormValues = {
  voucherDate: "",
  airline: "",
  type: "",
  particulars: "",
  remarks: "",
  debitAccount: "",
  employee: "",
  creditAccount: "",
  amount: "",
  payer: "",
};
