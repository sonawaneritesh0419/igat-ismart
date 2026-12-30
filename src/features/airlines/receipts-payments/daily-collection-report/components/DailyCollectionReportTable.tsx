import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/shared/components/common";
import type { ServerTable } from "@/shared/hooks";
import { formatAmount } from "@/shared/utils";
import type { DailyCollectionReportRow } from "../types/dailyCollectionReport.types";

// Result columns; sorting is done on the server
const columns: ColumnDef<DailyCollectionReportRow, unknown>[] = [
  { accessorKey: "documentNumber", header: "Document number" },
  { accessorKey: "cash", header: "Cash", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "cheque", header: "Cheque", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "card", header: "Card", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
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
