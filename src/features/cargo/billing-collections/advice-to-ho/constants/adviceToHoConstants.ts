import { pageMetaFromRoute } from "@/shared/components/common";
import type { AdviceToHoFormValues } from "../types/adviceToHo.types";

export const ROUTE_ID = "cargo.advice-to-ho";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the details, press Get details, then submit.");

export const FORM_ID = "advice-to-ho-form";

export const defaultValues: AdviceToHoFormValues = {
  airline: "",
  agent: "",
};
