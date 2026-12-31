import { pageMetaFromRoute } from "@/shared/components/common";
import type { OrCommissionFormValues } from "../types/orCommission.types";

export const ROUTE_ID = "airlines.or-commission";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the details, press Get details, then submit.");

export const FORM_ID = "or-commission-form";

// Location dropdown starts with "All locations" (as on the old screen)
export const ALL_LOCATIONS = { value: "ALL", label: "All locations" };

export const defaultValues: OrCommissionFormValues = {
  airline: "",
  station: "",
  location: ALL_LOCATIONS.value,
  fortnight: "1",
  month: "01",
  saleOrRefund: "SALE",
};
