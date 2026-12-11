import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/shared/components/common";
import type { ServerTable } from "@/shared/hooks";
import { formatDisplayDate } from "@/shared/utils";
import type { AwbListViewRow } from "../types/awbListView.types";

// Columns (wireframe pramane); sort server var
const columns: ColumnDef<AwbListViewRow, unknown>[] = [
  { accessorKey: "awb", header: "AWB" },
  { accessorKey: "airline", header: "Airline" },
  { accessorKey: "agent", header: "Agent" },
  { accessorKey: "date", header: "Date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "weight", header: "Weight", meta: { align: "right" } },
];

export function AwbListViewTable({ table }: { table: ServerTable<AwbListViewRow> }) {
  return (
    <DataTable
      columns={columns}
      serverTable={table}
      caption="AWB list view"
      getRowId={(row) => row.id}
    />
  );
}
