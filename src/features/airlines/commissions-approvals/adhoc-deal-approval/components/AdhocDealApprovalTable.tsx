import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/shared/components/common";
import type { ServerTable } from "@/shared/hooks";
import { formatDisplayDate } from "@/shared/utils";
import type { AdhocDealApprovalRow } from "../types/adhocDealApproval.types";

const columns: ColumnDef<AdhocDealApprovalRow, unknown>[] = [
  { accessorKey: "sector", header: "Sector" },
  { accessorKey: "classCarrier", header: "Class carrier" },
  { accessorKey: "from", header: "From", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "to", header: "To", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "commission", header: "Commission", meta: { align: "right" } },
];

export function AdhocDealApprovalTable({ table, onSelectionChange }: { table: ServerTable<AdhocDealApprovalRow>; onSelectionChange: (rows: AdhocDealApprovalRow[]) => void }) {
  return (
    <DataTable
      columns={columns}
      serverTable={table}
      caption="Pending deals"
      getRowId={(row) => row.id}
      enableRowSelection
      onSelectionChange={onSelectionChange}
    />
  );
}
