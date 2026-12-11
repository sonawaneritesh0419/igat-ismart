import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/shared/components/common";
import type { ServerTable } from "@/shared/hooks";
import type { QueryRow } from "../types/query.types";

// Columns (wireframe pramane); sort server var
const columns: ColumnDef<QueryRow, unknown>[] = [
  { accessorKey: "reference", header: "Reference" },
  { accessorKey: "description", header: "Description" },
];

export function QueryTable({ table }: { table: ServerTable<QueryRow> }) {
  return (
    <DataTable
      columns={columns}
      serverTable={table}
      caption="Query"
      getRowId={(row) => row.id}
    />
  );
}
