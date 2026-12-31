import { pageMetaFromRoute } from "@/shared/components/common";
import type { TdsCalculationFormValues } from "../types/tdsCalculation.types";

export const ROUTE_ID = "airlines.tds-calculation";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the airline and period, then submit.");

export const FORM_ID = "tds-calculation-form";

export const defaultValues: TdsCalculationFormValues = {
  airline: "",
  fortnight: "1",
  month: "01",
};
