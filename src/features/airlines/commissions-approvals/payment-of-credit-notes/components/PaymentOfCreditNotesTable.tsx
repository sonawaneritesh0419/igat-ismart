import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, FormSection } from "@/shared/components/common";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import type { PaymentOfCreditNotesLine } from "../types/paymentOfCreditNotes.types";

// Columns of the rows returned by Get details
const columns: ColumnDef<PaymentOfCreditNotesLine, unknown>[] = [
  { accessorKey: "airline", header: "Airline" },
  { accessorKey: "agent", header: "Agent" },
  { accessorKey: "ticketNumber", header: "Tkt no." },
  { accessorKey: "paxName", header: "Pax name" },
  { accessorKey: "creditNote", header: "Cr. no." },
  { accessorKey: "date", header: "Cr. note date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "amount", header: "Total amount", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "location", header: "Location" },
];

type Props = {
  rows: PaymentOfCreditNotesLine[];
  loading?: boolean;
  onSelectionChange: (rows: PaymentOfCreditNotesLine[]) => void;
};

// Rows from Get details (tag the rows to submit)
export function PaymentOfCreditNotesTable({ rows, loading, onSelectionChange }: Props) {
  return (
    <FormSection title="Credit notes (tag to pay)" grid={false}>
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
