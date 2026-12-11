import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/shared/components/common";
import type { ServerTable } from "@/shared/hooks";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import type { ReprintRow } from "../types/reprint.types";

// Columns (Proposed: wireframe madhe nahit)
const columns: ColumnDef<ReprintRow, unknown>[] = [
  { accessorKey: "documentNumber", header: "Document number" },
  { accessorKey: "date", header: "Date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "documentType", header: "Document type" },
  { accessorKey: "party", header: "Party" },
  { accessorKey: "amount", header: "Amount", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
];

export function ReprintTable({ table, onSelectionChange }: { table: ServerTable<ReprintRow>; onSelectionChange: (rows: ReprintRow[]) => void }) {
  return (
    <DataTable
      columns={columns}
      serverTable={table}
      caption="Reprint"
      getRowId={(row) => row.id}
      enableRowSelection
      onSelectionChange={onSelectionChange}
    />
  );
}
