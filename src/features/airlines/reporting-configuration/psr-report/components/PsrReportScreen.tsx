import { ReportDownloadButtons } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { psrReportDownloads } from "../api/psrReportApi";
import { pageMeta } from "../constants/psrReportConstants";
import { usePsrReport } from "../hooks/usePsrReport";
import { PsrReportFilters } from "./PsrReportFilters";
import { PsrReportTable } from "./PsrReportTable";

// PSR report (report). Buttons (wireframe): Show, Print.
export function PsrReportScreen() {
  const { report, lookups } = usePsrReport();

  return (
    <PageContainer pageMeta={pageMeta}>
      <PsrReportFilters
        form={report.filterForm}
        lookups={lookups}
        onShow={report.applyFilters}
        onReset={report.resetFilters}
        loading={report.table.loading}
      />
      <PsrReportTable table={report.table} />
      <div className="action-bar">
        <ReportDownloadButtons module={AIRLINES_API_MODULE}
          endpoints={psrReportDownloads}
          filters={report.table.filters}
          sort={report.table.sort}
          fileName="psr-report"
          disabled={!report.table.hasShown || report.table.total === 0}
        />
      </div>
    </PageContainer>
  );
}
