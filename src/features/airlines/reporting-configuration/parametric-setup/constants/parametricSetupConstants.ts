import { pageMetaFromRoute } from "@/shared/components/common";
import type { ParametricSetupFormValues } from "../types/parametricSetup.types";

export const ROUTE_ID = "airlines.parametric-setup";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit.");

export const FORM_ID = "parametric-setup-form";

export const defaultValues: ParametricSetupFormValues = {
  processCentre: "",
  accountingCentre: "",
  sunGlCodes: "",
  bankAccounts: [],
  creditCardCompany: "",
  expenseAccounts: "",
};
