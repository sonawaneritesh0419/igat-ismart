import { useState } from "react";
import { toast } from "sonner";
import { ENDPOINTS } from "@/shared/api";
import { useLookup, useReportScreen, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE, useAirlinesApi } from "@/features/airlines/shared";
import { adhocDealApprovalApi } from "../api/adhocDealApprovalApi";
import { defaultFilters } from "../constants/adhocDealApprovalConstants";
import type { AdhocDealApprovalFilters, AdhocDealApprovalRow } from "../types/adhocDealApproval.types";

// Pending deals (page ughadtach load), nivadlelya deals var approve / reject
export function useAdhocDealApproval() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const api = useAirlinesApi();
  const report = useReportScreen<AdhocDealApprovalFilters, AdhocDealApprovalRow>({ module: AIRLINES_API_MODULE, defaultFilters, request: adhocDealApprovalApi.list, autoLoad: true });
  const [selected, setSelected] = useState<AdhocDealApprovalRow[]>([]);

  const decide = async (kind: "approve" | "reject", remarks: string) => {
    const ids = selected.map((row) => row.id);
    const result = await api.post(kind, adhocDealApprovalApi[kind]({ ids, remarks }));
    if (result.ok) {
      toast.success(`${ids.length} deal(s) ${kind === "approve" ? "approved" : "rejected"}.`);
      setSelected([]);
      report.table.refetch();
    }
  };

  return {
    report,
    lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, agents },
    selected,
    setSelected,
    approve: (remarks: string) => void decide("approve", remarks),
    reject: (remarks: string) => void decide("reject", remarks),
    approving: api.state.approve.loading,
    rejecting: api.state.reject.loading,
  };
}
