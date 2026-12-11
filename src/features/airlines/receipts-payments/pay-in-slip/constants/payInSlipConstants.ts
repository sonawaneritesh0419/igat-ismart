import { pageMetaFromRoute } from "@/shared/components/common";
import type { PayInSlipFormValues } from "../types/payInSlip.types";

export const ROUTE_ID = "airlines.pay-in-slip";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "pay-in-slip-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const DEPOSIT_TYPE_OPTIONS = [
  { value: "CASH", label: "Cash" },
  { value: "CHEQUE", label: "Cheque" },
];
export const DOCUMENT_TYPE_OPTIONS = [
  { value: "INVOICE", label: "Invoice" },
  { value: "RECEIPT", label: "Receipt" },
  { value: "CREDIT_NOTE", label: "Credit note" },
  { value: "DEBIT_NOTE", label: "Debit note" },
  { value: "JOURNAL_VOUCHER", label: "Journal voucher" },
];
export const CLEARING_TYPE_OPTIONS = [
  { value: "LOCAL", label: "Local" },
  { value: "OUTSTATION", label: "Outstation" },
];

export const defaultValues: PayInSlipFormValues = {
  batchNumber: "",
  depositType: "",
  documentType: "",
  clearingType: "",
  bank: "",
  amount: "",
  denominations: {},
};
