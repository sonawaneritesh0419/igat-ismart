import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useLookup, useReportScreen } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { reprintApi } from "../api/reprintApi";
import { defaultFilters } from "../constants/reprintConstants";
import type { ReprintFilters, ReprintRow } from "../types/reprint.types";

// Report hook (doc section 9): Show dabla ki server kadun page-wise result.
export function useReprint() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const report = useReportScreen<ReprintFilters, ReprintRow>({ module: CARGO_API_MODULE, defaultFilters, request: reprintApi.list });
  const [selected, setSelected] = useState<ReprintRow[]>([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  return { report, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } }, selected, setSelected, previewOpen, setPreviewOpen };
}
