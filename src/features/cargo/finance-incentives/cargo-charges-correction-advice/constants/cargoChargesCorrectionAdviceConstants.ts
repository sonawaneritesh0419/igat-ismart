import { pageMetaFromRoute } from "@/shared/components/common";
import type { CargoChargesCorrectionAdviceFormValues } from "../types/cargoChargesCorrectionAdvice.types";

export const ROUTE_ID = "cargo.cargo-charges-correction-advice";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "cargo-charges-correction-advice-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const TYPE_OPTIONS = [
  { value: "DEBIT", label: "Debit" },
  { value: "CREDIT", label: "Credit" },
];
export const RECEIPT_TYPE_OPTIONS = [
  { value: "CASH", label: "Cash" },
  { value: "BANK", label: "Bank" },
  { value: "CARD", label: "Card" },
];

export const defaultValues: CargoChargesCorrectionAdviceFormValues = {
  date: "",
  type: "",
  particulars: "",
  awbNumber: "",
  debitAccount: "",
  creditAccount: "",
  amount: "",
  cgst: "",
  sgst: "",
  igst: "",
  totalAmount: "",
  receiptType: "",
};
