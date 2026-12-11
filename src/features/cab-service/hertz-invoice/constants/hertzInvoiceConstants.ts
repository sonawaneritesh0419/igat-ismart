import { pageMetaFromRoute } from "@/shared/components/common";
import type { HertzInvoiceFormValues } from "../types/hertzInvoice.types";

export const ROUTE_ID = "cab-service.hertz-invoice";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "hertz-invoice-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const RECEIPT_TYPE_OPTIONS = [
  { value: "CASH", label: "Cash" },
  { value: "BANK", label: "Bank" },
  { value: "CARD", label: "Card" },
];
export const CURRENCY_OPTIONS = [
  { value: "INR", label: "INR" },
  { value: "USD", label: "USD" },
  { value: "AUD", label: "AUD" },
  { value: "EUR", label: "EUR" },
];

export const defaultValues: HertzInvoiceFormValues = {
  receiptType: "",
  voucherDate: "",
  receivedFrom: "",
  office: "",
  currency: "",
  reservationNumber: "",
  pickupDate: "",
  returnDate: "",
  location: "",
  debitAccount: "",
  creditAccount: "",
  particulars: "",
  remarks: "",
  amountInr: "",
  foreignCurrencyAmount: "",
  roe: "",
  commission: "",
  gst: "",
  tds: "",
  netAmount: "",
  payer: "",
};
