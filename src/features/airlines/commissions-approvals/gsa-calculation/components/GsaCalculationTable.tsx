import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, FormSection } from "@/shared/components/common";
import { formatAmount } from "@/shared/utils";
import type { GsaCalculationLine } from "../types/gsaCalculation.types";

// Columns of the rows returned by Get details
const columns: ColumnDef<GsaCalculationLine, unknown>[] = [
  { accessorKey: "ticketNumber", header: "Ticket no." },
  { accessorKey: "tourCode", header: "Tour code" },
  { accessorKey: "fareBasis", header: "Fare basis" },
  { accessorKey: "basic", header: "Basic", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "iata", header: "IATA", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "or", header: "OR", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "gsaCommission", header: "GSA commission", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "location", header: "Location" },
];

type Props = {
  rows: GsaCalculationLine[];
  loading?: boolean;
};

// Rows from Get details (view only; the server does the calculation)
export function GsaCalculationTable({ rows, loading }: Props) {
  return (
    <FormSection title="Records" grid={false}>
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
