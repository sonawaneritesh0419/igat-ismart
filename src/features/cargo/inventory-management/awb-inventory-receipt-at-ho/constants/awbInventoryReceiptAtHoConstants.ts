import { pageMetaFromRoute } from "@/shared/components/common";
import type { AwbInventoryReceiptAtHoFormValues } from "../types/awbInventoryReceiptAtHo.types";

export const ROUTE_ID = "cargo.awb-inventory-receipt-at-ho";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit.");

export const FORM_ID = "awb-inventory-receipt-at-ho-form";

export const defaultValues: AwbInventoryReceiptAtHoFormValues = {
  receiptDate: "",
  airline: "",
  prefix: "",
  seriesFrom: "",
  seriesTo: "",
  total: "",
};
