import { pageMetaFromRoute } from "@/shared/components/common";
import type { StockSurrenderToAirlineFormValues } from "../types/stockSurrenderToAirline.types";

export const ROUTE_ID = "cargo.stock-surrender-to-airline";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit.");

export const FORM_ID = "stock-surrender-to-airline-form";

export const defaultValues: StockSurrenderToAirlineFormValues = {
  surrenderDate: "",
  airline: "",
  prefix: "",
  seriesFrom: "",
  seriesTo: "",
};
