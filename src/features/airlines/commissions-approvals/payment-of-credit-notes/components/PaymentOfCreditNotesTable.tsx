import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, FormSection } from "@/shared/components/common";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import type { PaymentOfCreditNotesLine } from "../types/paymentOfCreditNotes.types";

// Columns (wireframe pramane)
const columns: ColumnDef<PaymentOfCreditNotesLine, unknown>[] = [
  { accessorKey: "airline", header: "Airline" },
  { accessorKey: "agent", header: "Agent" },
  { accessorKey: "ticketNumber", header: "Ticket number" },
  { accessorKey: "creditNote", header: "Credit note" },
  { accessorKey: "date", header: "Date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "amount", header: "Amount", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "location", header: "Location" },
];

type Props = {
  rows: PaymentOfCreditNotesLine[];
  loading?: boolean;
  onSelectionChange: (rows: PaymentOfCreditNotesLine[]) => void;
};

// Get details ne aalelya oli: submit sathi oli nivada
export function PaymentOfCreditNotesTable({ rows, loading, onSelectionChange }: Props) {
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
