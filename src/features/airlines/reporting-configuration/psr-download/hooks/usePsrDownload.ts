import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { psrDownloadApi } from "../api/psrDownloadApi";
import { toPsrDownloadRequest } from "../api/psrDownloadMappers";
import { defaultValues } from "../constants/psrDownloadConstants";
import type { PsrDownloadFormValues, PsrDownloadResponse } from "../types/psrDownload.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function usePsrDownload() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<PsrDownloadFormValues, PsrDownloadResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "PSR download",
    saveRequest: (values) => psrDownloadApi.save(toPsrDownloadRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
