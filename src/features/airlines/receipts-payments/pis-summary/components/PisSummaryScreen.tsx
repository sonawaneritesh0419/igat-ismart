import { ReportDownloadButtons } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { pisSummaryDownloads } from "../api/pisSummaryApi";
import { pageMeta } from "../constants/pisSummaryConstants";
import { usePisSummary } from "../hooks/usePisSummary";
import { PisSummaryFilters } from "./PisSummaryFilters";
import { PisSummaryTable } from "./PisSummaryTable";

// PIS summary (report). Buttons (wireframe): Show, Print.
export function PisSummaryScreen() {
  const { report, lookups } = usePisSummary();

  return (
    <PageContainer pageMeta={pageMeta}>
      <PisSummaryFilters
        form={report.filterForm}
        lookups={lookups}
        onShow={report.applyFilters}
        onReset={report.resetFilters}
        loading={report.table.loading}
      />
      <PisSummaryTable table={report.table} />
      <div className="action-bar">
        <ReportDownloadButtons module={AIRLINES_API_MODULE}
          endpoints={pisSummaryDownloads}
          filters={report.table.filters}
          sort={report.table.sort}
          fileName="pis-summary"
          disabled={!report.table.hasShown || report.table.total === 0}
        />
      </div>
    </PageContainer>
  );
}
