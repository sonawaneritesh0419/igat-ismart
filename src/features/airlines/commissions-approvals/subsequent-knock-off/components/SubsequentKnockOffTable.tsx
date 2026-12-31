import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, FormSection } from "@/shared/components/common";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import type { SubsequentKnockOffLine } from "../types/subsequentKnockOff.types";

// Columns of the rows returned by Get details
const columns: ColumnDef<SubsequentKnockOffLine, unknown>[] = [
  { accessorKey: "documentNumber", header: "Document no." },
  { accessorKey: "date", header: "Date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "amount", header: "Amount", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "balance", header: "Balance", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
];

type Props = {
  rows: SubsequentKnockOffLine[];
  loading?: boolean;
  onSelectionChange: (rows: SubsequentKnockOffLine[]) => void;
};

// Rows from Get details (tag the rows to submit)
export function SubsequentKnockOffTable({ rows, loading, onSelectionChange }: Props) {
  return (
    <FormSection title="Documents (tag to knock off)" grid={false}>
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
