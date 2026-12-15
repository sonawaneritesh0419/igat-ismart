import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { importAwbApi } from "../api/importAwbApi";
import { toImportAwbRequest } from "../api/importAwbMappers";
import { defaultValues } from "../constants/importAwbConstants";
import type { ImportAwbFormValues, ImportAwbResponse } from "../types/importAwb.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useImportAwb() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<ImportAwbFormValues, ImportAwbResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "Import AWB",
    saveRequest: (values) => importAwbApi.save(toImportAwbRequest(values)),
    // Next: Manifest bhag tasach theva, fakt AWB bhag rikama; baki AWB server sangto
    afterSave: ({ form, response, values }) => {
      form.reset({ ...defaultValues, manifestNumber: values.manifestNumber, totalAwbs: values.totalAwbs, remainingAwbs: response.remainingAwbs ?? values.remainingAwbs });
    },
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, agents } };
}
