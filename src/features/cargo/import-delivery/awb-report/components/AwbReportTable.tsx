import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/shared/components/common";
import type { ServerTable } from "@/shared/hooks";
import { formatDisplayDate } from "@/shared/utils";
import type { AwbReportRow } from "../types/awbReport.types";

// Columns (wireframe pramane); sort server var
const columns: ColumnDef<AwbReportRow, unknown>[] = [
  { accessorKey: "awb", header: "AWB" },
  { accessorKey: "airline", header: "Airline" },
  { accessorKey: "location", header: "Location" },
  { accessorKey: "date", header: "Date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "weight", header: "Weight", meta: { align: "right" } },
];

export function AwbReportTable({ table }: { table: ServerTable<AwbReportRow> }) {
  return (
    <DataTable
      columns={columns}
      serverTable={table}
      caption="AWB report"
      getRowId={(row) => row.id}
    />
  );
}
