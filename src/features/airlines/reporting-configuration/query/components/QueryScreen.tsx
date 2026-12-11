import { PageContainer } from "@/shared/components/layout";
import { pageMeta } from "../constants/queryConstants";
import { useQuery } from "../hooks/useQuery";
import { QueryFilters } from "./QueryFilters";
import { QueryTable } from "./QueryTable";

// Query (report). Buttons (wireframe): Show.
export function QueryScreen() {
  const { report } = useQuery();

  return (
    <PageContainer pageMeta={pageMeta}>
      <QueryFilters
        form={report.filterForm}
        onShow={report.applyFilters}
        onReset={report.resetFilters}
        loading={report.table.loading}
      />
      <QueryTable table={report.table} />
    </PageContainer>
  );
}
