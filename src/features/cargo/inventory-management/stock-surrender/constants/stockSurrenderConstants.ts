import { pageMetaFromRoute } from "@/shared/components/common";
import type { StockSurrenderFormValues } from "../types/stockSurrender.types";

export const ROUTE_ID = "cargo.stock-surrender";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit.");

export const FORM_ID = "stock-surrender-form";

export const defaultValues: StockSurrenderFormValues = {
  agentOrLocation: "",
  surrenderDate: "",
  airline: "",
  prefix: "",
  seriesFrom: "",
  seriesTo: "",
};
