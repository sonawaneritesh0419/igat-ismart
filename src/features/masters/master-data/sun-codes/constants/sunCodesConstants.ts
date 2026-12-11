import { pageMetaFromRoute } from "@/shared/components/common";
import type { SunCodesFormValues } from "../types/sunCodes.types";

export const ROUTE_ID = "masters.sun-codes";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the SUN codes master data.");

export const FORM_ID = "sun-codes-form";

export const defaultValues: SunCodesFormValues = {
  walkInHandlingCode: "",
  tds194HCode: "",
  airlineSubsidiaryCode: "",
  airlineControlCode: "",
  saleServiceCode: "",
  refundServiceCode: "",
  voidServiceCode: "",
  agentHandlingCode: "",
  iataCommissionCode: "",
  orCommissionCode: "",
  gsaCommissionCode: "",
  cargoIataCode: "",
  cargoGsaCode: "",
  cargoIncentiveReceivable: "",
};
