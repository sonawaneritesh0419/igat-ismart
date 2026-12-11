import { pageMetaFromRoute } from "@/shared/components/common";
import type { MantoAirlineReceiptFormValues } from "../types/mantoAirlineReceipt.types";

export const ROUTE_ID = "cab-service.manto-airline-receipt";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "manto-airline-receipt-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const RECEIPT_TYPE_OPTIONS = [
  { value: "CASH", label: "Cash" },
  { value: "BANK", label: "Bank" },
  { value: "CARD", label: "Card" },
];
export const TRIP_TYPE_OPTIONS = [
  { value: "ONE_WAY", label: "One way" },
  { value: "RETURN", label: "Return" },
];

export const defaultValues: MantoAirlineReceiptFormValues = {
  receiptType: "",
  voucherDate: "",
  receivedFrom: "",
  pnr: "",
  flightCode: "",
  sector: "",
  tripType: "",
  debitAccount: "",
  creditAccount: "",
  particulars: "",
  remarks: "",
  exchangeRate: "",
  fare: "",
  tax: "",
  serviceCharge: "",
  total: "",
};
