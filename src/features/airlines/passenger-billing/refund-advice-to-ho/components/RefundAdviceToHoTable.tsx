import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, FormSection } from "@/shared/components/common";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import type { RefundAdviceToHoLine } from "../types/refundAdviceToHo.types";

// Columns (wireframe pramane)
const columns: ColumnDef<RefundAdviceToHoLine, unknown>[] = [
  { accessorKey: "agent", header: "Agent" },
  { accessorKey: "airline", header: "Airline" },
  { accessorKey: "ticketNumber", header: "Ticket number" },
  { accessorKey: "passenger", header: "Passenger" },
  { accessorKey: "creditNoteNumber", header: "Credit note number" },
  { accessorKey: "date", header: "Date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "amount", header: "Amount", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
];

type Props = {
  rows: RefundAdviceToHoLine[];
  loading?: boolean;
  onSelectionChange: (rows: RefundAdviceToHoLine[]) => void;
};

// Get details ne aalelya oli: submit sathi oli nivada
export function RefundAdviceToHoTable({ rows, loading, onSelectionChange }: Props) {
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
