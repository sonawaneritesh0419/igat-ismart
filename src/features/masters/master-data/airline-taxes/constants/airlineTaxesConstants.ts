import { pageMetaFromRoute, type GridColumn } from "@/shared/components/common";
import type { AirlineTaxesFormValues, AirlineTaxesLine } from "../types/airlineTaxes.types";

export const ROUTE_ID = "masters.airline-taxes";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the airline taxes master data.");

export const FORM_ID = "airline-taxes-form";

// Line items che columns
export const gridColumns: GridColumn[] = [
  { name: "taxDescription", header: "Tax description", type: "text" },
];

export const emptyLine: AirlineTaxesLine = { taxDescription: "" };

export const defaultValues: AirlineTaxesFormValues = {
  airline: "",
  lines: [emptyLine, emptyLine, emptyLine],
};
