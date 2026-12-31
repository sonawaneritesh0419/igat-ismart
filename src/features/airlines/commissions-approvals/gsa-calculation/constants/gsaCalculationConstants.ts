import { pageMetaFromRoute } from "@/shared/components/common";
import type { GsaCalculationFormValues } from "../types/gsaCalculation.types";

export const ROUTE_ID = "airlines.gsa-calculation";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the details, press Get details, then submit.");

export const FORM_ID = "gsa-calculation-form";

export const defaultValues: GsaCalculationFormValues = {
  airline: "",
  saleOrRefund: "SALE",
  fortnight: "1",
  month: "01",
  gsaCommissionPercent: "",
  station: "",
  location: "",
};
