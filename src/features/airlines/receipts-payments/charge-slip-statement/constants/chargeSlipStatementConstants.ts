import { pageMetaFromRoute } from "@/shared/components/common";
import type { ChargeSlipStatementFormValues } from "../types/chargeSlipStatement.types";

export const ROUTE_ID = "airlines.charge-slip-statement";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Charge collection statement: press Get details, tag the charge slips and submit.");

export const FORM_ID = "charge-slip-statement-form";

export const defaultValues: ChargeSlipStatementFormValues = {
  batchNumber: "",
  statementNumber: "",
  creditCardAccount: "",
  airline: "",
};
