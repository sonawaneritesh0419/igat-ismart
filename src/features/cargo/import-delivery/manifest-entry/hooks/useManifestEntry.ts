import { useEntryForm } from "@/shared/hooks";
import { manifestEntryApi } from "../api/manifestEntryApi";
import { toManifestEntryRequest } from "../api/manifestEntryMappers";
import { defaultValues } from "../constants/manifestEntryConstants";
import type { ManifestEntryFormValues, ManifestEntryResponse } from "../types/manifestEntry.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useManifestEntry() {
  const entry = useEntryForm<ManifestEntryFormValues, ManifestEntryResponse>({
    defaultValues,
    documentLabel: "Manifest entry",
    saveRequest: (values) => manifestEntryApi.save(toManifestEntryRequest(values)),
  });
  return { entry };
}
