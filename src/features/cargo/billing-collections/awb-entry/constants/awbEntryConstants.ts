import { pageMetaFromRoute } from "@/shared/components/common";
import type { AwbEntryFormValues } from "../types/awbEntry.types";

export const ROUTE_ID = "cargo.awb-entry";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "awb-entry-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const AWB_TYPE_OPTIONS = [
  { value: "DOMESTIC", label: "Domestic" },
  { value: "INTERNATIONAL", label: "International" },
];
export const RATE_TYPE_OPTIONS = [
  { value: "GENERAL", label: "General" },
  { value: "MINIMUM", label: "Minimum" },
  { value: "HIGH_DENSITY", label: "High density" },
  { value: "Q_RATE", label: "Q rate" },
  { value: "MUST_RIDE", label: "Must ride" },
  { value: "VALUABLE", label: "Valuable" },
  { value: "PERISHABLE", label: "Perishable" },
  { value: "DANGEROUS_GOODS", label: "Dangerous goods" },
];
export const PREPAID_OR_COLLECT_OPTIONS = [
  { value: "PREPAID", label: "Prepaid" },
  { value: "COLLECT", label: "Collect" },
];

export const defaultValues: AwbEntryFormValues = {
  date: "",
  awbNumber: "",
  airline: "",
  agent: "",
  passport: "",
  shipperName: "",
  shipperAddress: "",
  consigneeName: "",
  consigneeAddress: "",
  awbType: "",
  rateType: "",
  flightNumber: "",
  issueDate: "",
  manifestDate: "",
  origin: "",
  destination: "",
  via: "",
  pieces: "",
  grossWeight: "",
  chargeableWeight: "",
  rate: "",
  freightCharge: "",
  dueCarrier: "",
  dueAgent: "",
  prepaidOrCollect: "",
  remarks: "",
};
