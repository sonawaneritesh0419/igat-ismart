import { pageMetaFromRoute } from "@/shared/components/common";
import type { BankReceiptFormValues } from "../types/bankReceipt.types";

export const ROUTE_ID = "airlines.bank-receipt";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "bank-receipt-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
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
  paymentType: "",
  batchNumber: "",
  particulars: "",
  remarks: "",
  chequeOrUtrNumber: "",
  date: "",
  bank: "",
  debitAccount: "",
  creditAccount: "",
  amount: "",
  bankCharges: "",
};
