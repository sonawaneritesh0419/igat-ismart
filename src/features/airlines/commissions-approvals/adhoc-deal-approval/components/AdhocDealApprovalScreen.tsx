import { ApprovalPanel, Button } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { pageMeta } from "../constants/adhocDealApprovalConstants";
import { useAdhocDealApproval } from "../hooks/useAdhocDealApproval";
import { AdhocDealApprovalFilters } from "./AdhocDealApprovalFilters";
import { AdhocDealApprovalTable } from "./AdhocDealApprovalTable";

// Adhoc deal approval. Buttons (wireframe): Approve, Cancel. Reject is handled through ApprovalPanel.
export function AdhocDealApprovalScreen() {
  const { report, lookups, selected, setSelected, approve, reject, approving, rejecting } = useAdhocDealApproval();

  return (
    <PageContainer pageMeta={pageMeta}>
      <AdhocDealApprovalFilters form={report.filterForm} lookups={lookups} onShow={report.applyFilters} onReset={report.resetFilters} loading={report.table.loading} />
      <AdhocDealApprovalTable table={report.table} onSelectionChange={setSelected} />
      <ApprovalPanel
        status={selected.length ? `${selected.length} selected` : "Pending"}
        onApprove={approve}
        onReject={reject}
        approving={approving}
        rejecting={rejecting}
        remarksRequiredForReject={false}
        disabled={selected.length === 0}
      />
      <div className="action-bar">
        <Button variant="cancel" label="Cancel" onClick={report.resetFilters} />
      </div>
    </PageContainer>
  );
}
