import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, FormSection } from "@/shared/components/common";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import type { AdviceToHoLine } from "../types/adviceToHo.types";

// Columns (wireframe pramane)
const columns: ColumnDef<AdviceToHoLine, unknown>[] = [
  { accessorKey: "airline", header: "Airline" },
  { accessorKey: "agent", header: "Agent" },
  { accessorKey: "creditNote", header: "Credit note" },
  { accessorKey: "date", header: "Date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "amount", header: "Amount", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "accountCode", header: "Account code" },
];

type Props = {
  rows: AdviceToHoLine[];
  loading?: boolean;
  onSelectionChange: (rows: AdviceToHoLine[]) => void;
};

// Get details ne aalelya oli: submit sathi oli nivada
export function AdviceToHoTable({ rows, loading, onSelectionChange }: Props) {
  return (
    <FormSection title="Records" grid={false}>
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
