import { pageMetaFromRoute, type GridColumn } from "@/shared/components/common";
import type { ManifestEntryFormValues, ManifestEntryLine } from "../types/manifestEntry.types";

export const ROUTE_ID = "cargo.manifest-entry";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit.");

export const FORM_ID = "manifest-entry-form";

// Line items che columns (Proposed)
export const gridColumns: GridColumn[] = [
  { name: "awbNumber", header: "AWB number", type: "text" },
  { name: "pieces", header: "Pieces", type: "number" },
  { name: "weight", header: "Weight", type: "number" },
  { name: "origin", header: "Origin", type: "text" },
  { name: "destination", header: "Destination", type: "text" },
];

export const emptyLine: ManifestEntryLine = { awbNumber: "", pieces: "", weight: "", origin: "", destination: "" };

export const defaultValues: ManifestEntryFormValues = {
  flightNumber: "",
  flightDate: "",
  numberOfAwbs: "",
  lines: [emptyLine, emptyLine, emptyLine],
};
