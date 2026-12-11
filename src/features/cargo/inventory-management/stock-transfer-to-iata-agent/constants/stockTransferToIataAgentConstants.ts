import { pageMetaFromRoute } from "@/shared/components/common";
import type { StockTransferToIataAgentFormValues } from "../types/stockTransferToIataAgent.types";

export const ROUTE_ID = "cargo.stock-transfer-to-iata-agent";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit.");

export const FORM_ID = "stock-transfer-to-iata-agent-form";

export const defaultValues: StockTransferToIataAgentFormValues = {
  transferDate: "",
  airline: "",
  prefix: "",
  seriesFrom: "",
  seriesTo: "",
  agent: "",
};
