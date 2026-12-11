import { PageContainer } from "@/shared/components/layout";
import { pageMeta } from "../constants/awbListViewConstants";
import { useAwbListView } from "../hooks/useAwbListView";
import { AwbListViewFilters } from "./AwbListViewFilters";
import { AwbListViewTable } from "./AwbListViewTable";

// AWB list view (report). Buttons (wireframe): View AWB, Reset.
export function AwbListViewScreen() {
  const { report } = useAwbListView();

  return (
    <PageContainer pageMeta={pageMeta}>
      <AwbListViewFilters
        form={report.filterForm}
        onShow={report.applyFilters}
        onReset={report.resetFilters}
        loading={report.table.loading}
      />
      <AwbListViewTable table={report.table} />
    </PageContainer>
  );
}
