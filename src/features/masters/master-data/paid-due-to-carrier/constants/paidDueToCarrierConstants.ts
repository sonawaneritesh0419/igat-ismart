import { pageMetaFromRoute } from "@/shared/components/common";
import type { PaidDueToCarrierFormValues } from "../types/paidDueToCarrier.types";

export const ROUTE_ID = "masters.paid-due-to-carrier";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the paid due to carrier master data.");

export const FORM_ID = "paid-due-to-carrier-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const WEIGHT_BASIS_OPTIONS = [
  { value: "GROSS_WEIGHT", label: "Gross weight" },
  { value: "CHARGEABLE_WEIGHT", label: "Chargeable weight" },
];

export const defaultValues: PaidDueToCarrierFormValues = {
  fuelSurchargeRate: "",
  securityChargeRate: "",
  xRayRate: "",
  weightBasis: "",
  minimumAwc: "",
  awcRate: "",
};
