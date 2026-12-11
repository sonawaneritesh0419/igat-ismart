import { Printer } from "lucide-react";
import { Button, DocumentPreview, PermissionGate, SavedDocument } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import { pageMeta } from "../constants/reprintConstants";
import { useReprint } from "../hooks/useReprint";
import { ReprintFilters } from "./ReprintFilters";
import { ReprintTable } from "./ReprintTable";

// Reprint (report). Buttons (wireframe): Show, Print.
export function ReprintScreen() {
  const { report, lookups, selected, setSelected, previewOpen, setPreviewOpen } = useReprint();
  const document = selected[0];

  return (
    <PageContainer pageMeta={pageMeta}>
      <ReprintFilters
        form={report.filterForm}
        lookups={lookups}
        onShow={report.applyFilters}
        onReset={report.resetFilters}
        loading={report.table.loading}
      />
      <ReprintTable table={report.table} onSelectionChange={setSelected} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_PRINT}>
          <Button
            variant="preview"
            icon={Printer}
            label="Print"
            disabled={!document}
            tooltip={document ? `Print ${document.documentNumber}` : "Select a document first"}
            onClick={() => setPreviewOpen(true)}
          />
        </PermissionGate>
      </div>
      {document && (
        <DocumentPreview open={previewOpen} onOpenChange={setPreviewOpen} title={`Reprint ${document.documentNumber}`}>
          <SavedDocument
            title={document.documentType}
            number={document.documentNumber}
            rows={[
              ["Date", formatDisplayDate(document.date)],
              ["Party", document.party],
              ["Amount", formatAmount(document.amount, { currency: true })],
              ["Copy", "Duplicate"],
            ]}
          />
        </DocumentPreview>
      )}
    </PageContainer>
  );
}
