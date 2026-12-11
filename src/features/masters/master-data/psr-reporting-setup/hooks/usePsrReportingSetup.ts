import { useEntryForm } from "@/shared/hooks";
import { psrReportingSetupApi } from "../api/psrReportingSetupApi";
import { toPsrReportingSetupRequest } from "../api/psrReportingSetupMappers";
import { defaultValues } from "../constants/psrReportingSetupConstants";
import type { PsrReportingSetupFormValues, PsrReportingSetupResponse } from "../types/psrReportingSetup.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function usePsrReportingSetup() {
  const entry = useEntryForm<PsrReportingSetupFormValues, PsrReportingSetupResponse>({
    defaultValues,
    documentLabel: "PSR reporting setup",
    saveRequest: (values) => psrReportingSetupApi.save(toPsrReportingSetupRequest(values)),
  });
  return { entry };
}
