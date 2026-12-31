import { pageMetaFromRoute } from "@/shared/components/common";
import type { UpdationsFormValues } from "../types/updations.types";

export const ROUTE_ID = "airlines.updations";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the module and what to update, then submit.");

export const FORM_ID = "updations-form";

// Module name (old screen shows "Master"; other modules to be confirmed by the client)
export const MODULE_NAME_OPTIONS = [{ value: "MASTER", label: "Master" }];

// Description list for each module (old screen: the Master list; the last two names are cut off there)
export const DESCRIPTION_OPTIONS: Record<string, { value: string; label: string }[]> = {
  MASTER: [
    { value: "AIRLINES", label: "Airlines" },
    { value: "DEBTORS", label: "Debtors" },
    { value: "CHANGE_STATUS", label: "Change status" },
    { value: "DEAL_DELETE", label: "Deal delete" },
  ],
};

export const defaultValues: UpdationsFormValues = {
  moduleName: "MASTER",
  description: "",
};
