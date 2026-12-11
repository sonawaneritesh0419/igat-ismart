import { pageMetaFromRoute } from "@/shared/components/common";
import type { ImportAwbFormValues } from "../types/importAwb.types";

export const ROUTE_ID = "cargo.import-awb";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit.");

export const FORM_ID = "import-awb-form";

export const defaultValues: ImportAwbFormValues = {
  manifestNumber: "",
  totalAwbs: "",
  remainingAwbs: "",
  awbNumber: "",
  airline: "",
  agent: "",
  consignee: "",
  address: "",
  city: "",
  gstin: "",
  origin: "",
  arrivalFlight: "",
  arrivalDate: "",
  notify: "",
  contents: "",
  pieces: "",
  weight: "",
  description: "",
};
