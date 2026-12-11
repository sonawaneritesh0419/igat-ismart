import { PageContainer } from "@/shared/components/layout";
import { pageMeta } from "../constants/awbReportConstants";
import { useAwbReport } from "../hooks/useAwbReport";
import { AwbReportFilters } from "./AwbReportFilters";
import { AwbReportTable } from "./AwbReportTable";

// AWB report (report). Buttons (wireframe): Show.
export function AwbReportScreen() {
  const { report, lookups } = useAwbReport();

  return (
    <PageContainer pageMeta={pageMeta}>
      <AwbReportFilters
        form={report.filterForm}
        lookups={lookups}
        onShow={report.applyFilters}
        onReset={report.resetFilters}
        loading={report.table.loading}
      />
      <AwbReportTable table={report.table} />
    </PageContainer>
  );
}
