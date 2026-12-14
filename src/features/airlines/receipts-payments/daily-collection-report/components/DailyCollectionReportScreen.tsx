import { ReportDownloadButtons } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { dailyCollectionReportDownloads } from "../api/dailyCollectionReportApi";
import { pageMeta } from "../constants/dailyCollectionReportConstants";
import { useDailyCollectionReport } from "../hooks/useDailyCollectionReport";
import { DailyCollectionReportFilters } from "./DailyCollectionReportFilters";
import { DailyCollectionReportTable } from "./DailyCollectionReportTable";

// Daily collection report (report). Buttons (wireframe): Show, Print.
export function DailyCollectionReportScreen() {
  const { report, lookups } = useDailyCollectionReport();

  return (
    <PageContainer pageMeta={pageMeta}>
      <DailyCollectionReportFilters
        form={report.filterForm}
        lookups={lookups}
        onShow={report.applyFilters}
        onReset={report.resetFilters}
        loading={report.table.loading}
      />
      <DailyCollectionReportTable table={report.table} />
      <div className="action-bar">
        <ReportDownloadButtons module={AIRLINES_API_MODULE}
          endpoints={dailyCollectionReportDownloads}
          filters={report.table.filters}
          sort={report.table.sort}
          fileName="daily-collection-report"
          disabled={!report.table.hasShown || report.table.total === 0}
        />
      </div>
    </PageContainer>
  );
}
