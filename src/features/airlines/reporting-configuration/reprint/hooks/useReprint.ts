import { useState } from "react";
import { useReportScreen } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { reprintApi } from "../api/reprintApi";
import { prepareReprintPayload } from "../api/reprintMappers";
import { defaultFilters } from "../constants/reprintConstants";
import type { ReprintFilters, ReprintRow } from "../types/reprint.types";
import { logReprintEvent, logReprintPayload } from "../utils/reprintEvents";

// Report hook: on Show the server returns the result page by page.
export function useReprint() {

  const report = useReportScreen<ReprintFilters, ReprintRow>({
    module: AIRLINES_API_MODULE,
    defaultFilters,
    request: (params) => {
      const payload = prepareReprintPayload(params);
      logReprintPayload(payload);
      return logReprintEvent("Show", reprintApi.list(payload.data as typeof params));
    },
  });
  // The tagged row is the document to print
  const [selected, setSelected] = useState<ReprintRow[]>([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  return { report, selected, setSelected, previewOpen, setPreviewOpen };
}
