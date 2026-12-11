import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, FormSection } from "@/shared/components/common";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import type { IncentiveReceivableLine } from "../types/incentiveReceivable.types";

// Columns (wireframe pramane)
const columns: ColumnDef<IncentiveReceivableLine, unknown>[] = [
  { accessorKey: "awb", header: "AWB" },
  { accessorKey: "date", header: "Date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "agent", header: "Agent" },
  { accessorKey: "freight", header: "Freight", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "incentive", header: "Incentive", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
];

type Props = {
  rows: IncentiveReceivableLine[];
  loading?: boolean;
};

// Get details ne aalelya oli (fakt pahnyasathi; hisheb server cha)
export function IncentiveReceivableTable({ rows, loading }: Props) {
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
