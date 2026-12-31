import { pageMetaFromRoute } from "@/shared/components/common";
import type { AdhocDealApprovalFormValues, AdhocDealSector } from "../types/adhocDealApproval.types";

export const ROUTE_ID = "airlines.adhoc-deal-approval";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the deal: header, sectors (+ adds a sector) and calculation basis, then submit for approval.");

export const FORM_ID = "adhoc-deal-approval-form";

// Calculation basis radio (old screen shows Percentage and Net net fare)
export const CALCULATION_BASIS_OPTIONS = [
  { value: "PERCENTAGE", label: "Percentage" },
  { value: "NET_NET_FARE", label: "Net net fare" },
];

// The old screen had 20 fixed sector blocks, so + stops at 20
export const MAX_SECTORS = 20;

// A new empty sector row
export const emptySector = (): AdhocDealSector => ({
  origin: "",
  destination: "",
  class1: "",
  carrier1: "",
  class2: "",
  carrier2: "",
  class3: "",
  carrier3: "",
  class4: "",
  carrier4: "",
  class5: "",
  carrier5: "",
  fromDate: "",
  toDate: "",
  weekendChargeApplicable: false,
});

export const defaultValues: AdhocDealApprovalFormValues = {
  tourCode: "",
  fareBasis: "",
  pnrNumber: "",
  airline: "",
  validityFrom: "",
  validityTo: "",
  agent: "",
  sectors: [emptySector()],
  calculationBasis: "PERCENTAGE",
  percentage: "",
  netOfIata: false,
  costPrice: "",
  stopoverCharges: "",
  stopoverCount: "",
  weekendCharges: "",
};
