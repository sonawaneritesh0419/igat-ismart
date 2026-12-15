import { ReportDownloadButtons } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { dataListingDownloads } from "../api/dataListingApi";
import { pageMeta } from "../constants/dataListingConstants";
import { useDataListing } from "../hooks/useDataListing";
import { DataListingFilters } from "./DataListingFilters";
import { DataListingTable } from "./DataListingTable";

// Data listing (report). Buttons (wireframe): Show, Export Excel.
export function DataListingScreen() {
  const { report, lookups } = useDataListing();

  return (
    <PageContainer pageMeta={pageMeta}>
      <DataListingFilters
        form={report.filterForm}
        lookups={lookups}
        onShow={report.applyFilters}
        onReset={report.resetFilters}
        loading={report.table.loading}
      />
      <DataListingTable table={report.table} />
      <div className="action-bar">
        <ReportDownloadButtons module={AIRLINES_API_MODULE}
          endpoints={dataListingDownloads}
          filters={report.table.filters}
          sort={report.table.sort}
          fileName="data-listing"
          disabled={!report.table.hasShown || report.table.total === 0}
        />
      </div>
    </PageContainer>
  );
}
