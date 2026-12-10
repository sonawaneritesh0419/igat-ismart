import { Download, FileText, Printer } from "lucide-react";
import { PERMISSIONS } from "@/shared/constants";
import { useReportDownload } from "@/shared/hooks/useReportDownload";
import type { ServerSort, TableFilters } from "@/shared/hooks/useServerTable";
import { Button } from "./Button";
import { PermissionGate } from "./PermissionGate";

type ReportDownloadButtonsProps = {
  // Pratyek button cha swatacha API (shared/api/apiEndpoints.ts madhun)
  endpoints: { print?: string; pdf?: string; excel?: string };
  filters: TableFilters;
  sort?: ServerSort;
  // File che nav server ne dile nahi tar (extension shivay)
  fileName?: string;
  // Show dabanyapurvi download nako
  disabled?: boolean;
};

// Print, PDF, Excel (doc section 7 aani 9): file server var banate, button fakt download karto.
// Permission: Print = report:print, PDF aani Excel = report:export.
export function ReportDownloadButtons({ endpoints, filters, sort, fileName = "report", disabled }: ReportDownloadButtonsProps) {
  const { download, running } = useReportDownload();
  const params = { ...filters, sortBy: sort?.by, sortDir: sort?.dir };

  return (
    <>
      {endpoints.print && (
        <PermissionGate permission={PERMISSIONS.REPORT_PRINT}>
          <Button
            variant="preview"
            icon={Printer}
            label="Print"
            loading={running.print}
            disabled={disabled}
            onClick={() => download("print", { url: endpoints.print!, params, fallbackName: `${fileName}-print.pdf` })}
          />
        </PermissionGate>
      )}
      {endpoints.pdf && (
        <PermissionGate permission={PERMISSIONS.REPORT_EXPORT}>
          <Button
            variant="secondary"
            icon={FileText}
            label="PDF"
            loading={running.pdf}
            disabled={disabled}
            onClick={() => download("pdf", { url: endpoints.pdf!, params, fallbackName: `${fileName}.pdf` })}
          />
        </PermissionGate>
      )}
      {endpoints.excel && (
        <PermissionGate permission={PERMISSIONS.REPORT_EXPORT}>
          <Button
            variant="secondary"
            icon={Download}
            label="Excel"
            loading={running.excel}
            disabled={disabled}
            onClick={() => download("excel", { url: endpoints.excel!, params, fallbackName: `${fileName}.xlsx` })}
          />
        </PermissionGate>
      )}
    </>
  );
}
