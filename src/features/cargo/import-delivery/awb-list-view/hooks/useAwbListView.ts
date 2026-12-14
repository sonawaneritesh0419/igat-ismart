import { useReportScreen } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { awbListViewApi } from "../api/awbListViewApi";
import { defaultFilters } from "../constants/awbListViewConstants";
import type { AwbListViewFilters, AwbListViewRow } from "../types/awbListView.types";

// Report hook (doc section 9): Show dabla ki server kadun page-wise result.
export function useAwbListView() {
  const report = useReportScreen<AwbListViewFilters, AwbListViewRow>({ module: CARGO_API_MODULE, defaultFilters, request: awbListViewApi.list });
  return { report };
}
