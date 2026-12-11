import { pageMetaFromRoute, type GridColumn } from "@/shared/components/common";
import type { ReissueChargesFormValues, ReissueChargesLine } from "../types/reissueCharges.types";

export const ROUTE_ID = "masters.reissue-charges";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the reissue charges master data.");

export const FORM_ID = "reissue-charges-form";

// Line items che columns
export const gridColumns: GridColumn[] = [
  { name: "description", header: "Description", type: "text" },
  { name: "applicable", header: "Applicable", type: "select", options: [{ value: "Y", label: "Yes" }, { value: "N", label: "No" }] },
  { name: "commissionablePercent", header: "Commissionable %", type: "number" },
];

export const emptyLine: ReissueChargesLine = { description: "", applicable: "", commissionablePercent: "" };

export const defaultValues: ReissueChargesFormValues = {
  airline: "",
  lines: [emptyLine, emptyLine, emptyLine],
};
