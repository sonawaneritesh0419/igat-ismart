import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, FormSection } from "@/shared/components/common";
import { formatAmount } from "@/shared/utils";
import type { OrCommissionLine } from "../types/orCommission.types";

// Columns (Proposed: wireframe madhe nahit)
const columns: ColumnDef<OrCommissionLine, unknown>[] = [
  { accessorKey: "ticketNumber", header: "Ticket number" },
  { accessorKey: "agent", header: "Agent" },
  { accessorKey: "fare", header: "Fare", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "orPercent", header: "OR %", meta: { align: "right" } },
  { accessorKey: "orAmount", header: "OR amount", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
];

type Props = {
  rows: OrCommissionLine[];
  loading?: boolean;
};

// Get details ne aalelya oli (fakt pahnyasathi; hisheb server cha)
export function OrCommissionTable({ rows, loading }: Props) {
  return (
    <FormSection title="Records (Proposed)" grid={false}>
      <DataTable
        columns={columns}
        data={rows}
        loading={loading}
        getRowId={(row) => row.id}
        emptyMessage="Press Get details to load the records."
      />
    </FormSection>
  );
}
