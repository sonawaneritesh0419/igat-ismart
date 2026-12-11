import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/shared/components/common";
import type { ServerTable } from "@/shared/hooks";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import type { DataListingRow } from "../types/dataListing.types";

// Columns (wireframe pramane); sort server var
const columns: ColumnDef<DataListingRow, unknown>[] = [
  { accessorKey: "reference", header: "Reference" },
  { accessorKey: "date", header: "Date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "agent", header: "Agent" },
  { accessorKey: "amount", header: "Amount", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
];

export function DataListingTable({ table }: { table: ServerTable<DataListingRow> }) {
  return (
    <DataTable
      columns={columns}
      serverTable={table}
      caption="Data listing"
      getRowId={(row) => row.id}
    />
  );
}
