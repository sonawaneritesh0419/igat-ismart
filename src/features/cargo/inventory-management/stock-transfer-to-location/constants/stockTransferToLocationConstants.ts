import { pageMetaFromRoute } from "@/shared/components/common";
import type { StockTransferToLocationFormValues } from "../types/stockTransferToLocation.types";

export const ROUTE_ID = "cargo.stock-transfer-to-location";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit.");

export const FORM_ID = "stock-transfer-to-location-form";

export const defaultValues: StockTransferToLocationFormValues = {
  transferDate: "",
  airline: "",
  prefix: "",
  seriesFrom: "",
  seriesTo: "",
  location: "",
};
