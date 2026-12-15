import { useState } from "react";
import { useReportScreen } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { reprintApi } from "../api/reprintApi";
import { defaultFilters } from "../constants/reprintConstants";
import type { ReprintFilters, ReprintRow } from "../types/reprint.types";

// Report hook (doc section 9): Show dabla ki server kadun page-wise result.
export function useReprint() {
  const report = useReportScreen<ReprintFilters, ReprintRow>({ module: AIRLINES_API_MODULE, defaultFilters, request: reprintApi.list });
  const [selected, setSelected] = useState<ReprintRow[]>([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  return { report, selected, setSelected, previewOpen, setPreviewOpen };
}
