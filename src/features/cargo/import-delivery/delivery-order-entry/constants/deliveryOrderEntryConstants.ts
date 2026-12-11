import { pageMetaFromRoute } from "@/shared/components/common";
import type { DeliveryOrderEntryFormValues } from "../types/deliveryOrderEntry.types";

export const ROUTE_ID = "cargo.delivery-order-entry";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "delivery-order-entry-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const RECEIPT_TYPE_OPTIONS = [
  { value: "CASH", label: "Cash" },
  { value: "BANK", label: "Bank" },
  { value: "CARD", label: "Card" },
];

export const defaultValues: DeliveryOrderEntryFormValues = {
  awbNumber: "",
  date: "",
  manifestNumber: "",
  agent: "",
  airline: "",
  consignee: "",
  address: "",
  gstin: "",
  arrivalFlight: "",
  arrivalDate: "",
  notify: "",
  contents: "",
  description: "",
  pieces: "",
  weight: "",
  freight: "",
  charges: "",
  gst: "",
  grandTotal: "",
  receiptType: "",
  bankDetails: "",
};
