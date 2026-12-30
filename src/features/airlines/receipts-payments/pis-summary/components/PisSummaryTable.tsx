import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/shared/components/common";
import type { ServerTable } from "@/shared/hooks";
import { formatAmount } from "@/shared/utils";
import type { PisSummaryRow } from "../types/pisSummary.types";

// Result columns; sorting is done on the server
const columns: ColumnDef<PisSummaryRow, unknown>[] = [
  { accessorKey: "location", header: "Location" },
  { accessorKey: "opening", header: "Opening", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "receipt", header: "Receipt", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "deposit", header: "Deposit", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "closingBalance", header: "Closing balance", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
];

export function PisSummaryTable({ table }: { table: ServerTable<PisSummaryRow> }) {
  return (
    <DataTable
      columns={columns}
      serverTable={table}
      caption="PIS summary"
      getRowId={(row) => row.id}
    />
  );
}
