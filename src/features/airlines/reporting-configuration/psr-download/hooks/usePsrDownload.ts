import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { psrDownloadApi } from "../api/psrDownloadApi";
import { preparePsrDownloadPayload, toPsrDownloadRequest } from "../api/psrDownloadMappers";
import { defaultValues } from "../constants/psrDownloadConstants";
import type { PsrDownloadFormValues, PsrDownloadResponse } from "../types/psrDownload.types";
import { logPsrDownloadEvent, logPsrDownloadPayload } from "../utils/psrDownloadEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function usePsrDownload() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<PsrDownloadFormValues, PsrDownloadResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "PSR download",
    saveRequest: (values) => logPsrDownloadEvent("Submit", psrDownloadApi.save(toPsrDownloadRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logPsrDownloadPayload(preparePsrDownloadPayload(values), response);
      form.reset(defaultValues);
    },
  });

  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
