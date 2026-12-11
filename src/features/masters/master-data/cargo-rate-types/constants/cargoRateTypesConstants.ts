import { pageMetaFromRoute } from "@/shared/components/common";
import type { CargoRateTypesFormValues } from "../types/cargoRateTypes.types";

export const ROUTE_ID = "masters.cargo-rate-types";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the cargo rate types master data.");

export const FORM_ID = "cargo-rate-types-form";

export const defaultValues: CargoRateTypesFormValues = {
  general: false,
  minimum: false,
  highDensity: false,
  qRate: false,
  mustRide: false,
  valuable: false,
  perishable: false,
  dangerousGoods: false,
};
