import { pageMetaFromRoute } from "@/shared/components/common";
import type { PsrFinalizationFormValues } from "../types/psrFinalization.types";

export const ROUTE_ID = "airlines.psr-finalization";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "PSR finalization (block invoices to be void). Legacy workflow: confirm retention before development.");

export const FORM_ID = "psr-finalization-form";

// Airline dropdown starts with "All" (as on the old screen)
export const ALL_AIRLINES = { value: "ALL", label: "All" };

export const defaultValues: PsrFinalizationFormValues = {
  airline: ALL_AIRLINES.value,
  fortnight: "1",
  // Old screen: "Select month"
  month: "",
};
