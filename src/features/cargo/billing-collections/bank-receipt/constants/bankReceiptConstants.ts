import { pageMetaFromRoute } from "@/shared/components/common";
import type { BankReceiptFormValues } from "../types/bankReceipt.types";

export const ROUTE_ID = "cargo.bank-receipt";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "bank-receipt-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const TRANSACTION_TYPE_OPTIONS = [
  { value: "SALE", label: "Sale" },
  { value: "REFUND", label: "Refund" },
  { value: "RECEIPT", label: "Receipt" },
  { value: "PAYMENT", label: "Payment" },
];
export const PAYMENT_TYPE_OPTIONS = [
  { value: "CASH", label: "Cash" },
  { value: "CHEQUE", label: "Cheque" },
  { value: "CARD", label: "Card" },
  { value: "NEFT_RTGS", label: "NEFT / RTGS" },
  { value: "UPI", label: "UPI" },
];

export const defaultValues: BankReceiptFormValues = {
  voucherDate: "",
  airline: "",
  transactionType: "",
  particulars: "",
  remarks: "",
  paymentType: "",
  chequeOrUtrNumber: "",
  date: "",
  bank: "",
  debitAccount: "",
  creditAccount: "",
  amount: "",
  taxAmount: "",
};
