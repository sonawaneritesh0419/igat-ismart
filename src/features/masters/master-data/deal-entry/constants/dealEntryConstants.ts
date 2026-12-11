import { pageMetaFromRoute, type GridColumn } from "@/shared/components/common";
import type { DealEntryFormValues, DealEntryLine } from "../types/dealEntry.types";

export const ROUTE_ID = "masters.deal-entry";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the deal entry master data.");

export const FORM_ID = "deal-entry-form";

// Line items che columns
export const gridColumns: GridColumn[] = [
  { name: "sector", header: "Sector", type: "text" },
  { name: "classCarrier1", header: "Class carrier 1", type: "text" },
  { name: "classCarrier2", header: "Class carrier 2", type: "text" },
  { name: "classCarrier3", header: "Class carrier 3", type: "text" },
  { name: "from", header: "From", type: "date" },
  { name: "to", header: "To", type: "date" },
  { name: "commission", header: "Commission", type: "number" },
];

export const emptyLine: DealEntryLine = { sector: "", classCarrier1: "", classCarrier2: "", classCarrier3: "", from: "", to: "", commission: "" };

export const defaultValues: DealEntryFormValues = {
  tourCode: "",
  fareBasis: "",
  airline: "",
  validityFrom: "",
  validityTo: "",
  agent: "",
  lines: [emptyLine, emptyLine, emptyLine],
};
