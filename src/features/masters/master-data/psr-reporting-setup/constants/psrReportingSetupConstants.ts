import { pageMetaFromRoute } from "@/shared/components/common";
import type { PsrReportingSetupFormValues } from "../types/psrReportingSetup.types";

export const ROUTE_ID = "masters.psr-reporting-setup";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the PSR reporting setup master data.");

export const FORM_ID = "psr-reporting-setup-form";

export const defaultValues: PsrReportingSetupFormValues = {
  locationWise: false,
  manualIncludingMpds: false,
  automatedIncludingMpds: false,
  cutAndPayGsa: false,
  eTicketPsr: false,
};
