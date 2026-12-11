import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/shared/components/common";
import type { ServerTable } from "@/shared/hooks";
import { formatAmount } from "@/shared/utils";
import type { DailyCollectionReportRow } from "../types/dailyCollectionReport.types";

// Columns (wireframe pramane); sort server var
const columns: ColumnDef<DailyCollectionReportRow, unknown>[] = [
  { accessorKey: "documentNumber", header: "Document number" },
  { accessorKey: "agent", header: "Agent" },
  { accessorKey: "amount", header: "Amount", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
];

export function DailyCollectionReportTable({ table }: { table: ServerTable<DailyCollectionReportRow> }) {
  return (
    <DataTable
      columns={columns}
      serverTable={table}
      caption="Daily collection report"
      getRowId={(row) => row.id}
    />
  );
}
