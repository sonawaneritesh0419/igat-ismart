import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, FormSection } from "@/shared/components/common";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import type { SubsequentKnockOffLine } from "../types/subsequentKnockOff.types";

// Columns (Proposed: wireframe madhe nahit)
const columns: ColumnDef<SubsequentKnockOffLine, unknown>[] = [
  { accessorKey: "documentNumber", header: "Document number" },
  { accessorKey: "date", header: "Date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "amount", header: "Amount", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "balance", header: "Balance", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
];

type Props = {
  rows: SubsequentKnockOffLine[];
  loading?: boolean;
  onSelectionChange: (rows: SubsequentKnockOffLine[]) => void;
};

// Get details ne aalelya oli: submit sathi oli nivada
export function SubsequentKnockOffTable({ rows, loading, onSelectionChange }: Props) {
  return (
    <FormSection title="Records (Proposed)" grid={false}>
      <DataTable
        columns={columns}
        data={rows}
        loading={loading}
        getRowId={(row) => row.id}
        emptyMessage="Press Get details to load the records."
        enableRowSelection
        onSelectionChange={onSelectionChange}
      />
    </FormSection>
  );
}
