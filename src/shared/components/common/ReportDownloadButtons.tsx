import { Download, FileText, Printer } from "lucide-react";
import { PERMISSIONS } from "@/shared/constants";
import { useReportDownload } from "@/shared/hooks/useReportDownload";
import type { ServerSort, TableFilters } from "@/shared/hooks/useServerTable";
import type { ApiModule } from "@/shared/types";
import { Button } from "./Button";
import { PermissionGate } from "./PermissionGate";

type ReportDownloadButtonsProps = {
  // Each button has its own API endpoint (from shared/api/apiEndpoints.ts).
  endpoints: { print?: string; pdf?: string; excel?: string };
  filters: TableFilters;
  sort?: ServerSort;
  // Used when the server does not provide a file name (without extension).
  fileName?: string;
  // Do not allow downloads before clicking Show.
  disabled?: boolean;
  // Phase 14: kontya module cha report (module cha server vaparla jato)
  module?: ApiModule;
};

// Print, PDF, Excel: The file is generated on the server; the button only downloads it.
// Permission: Print = report:print, PDF and Excel = report:export.
export function ReportDownloadButtons({ endpoints, filters, sort, fileName = "report", disabled, module }: ReportDownloadButtonsProps) {
  const { download, running } = useReportDownload(module);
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
