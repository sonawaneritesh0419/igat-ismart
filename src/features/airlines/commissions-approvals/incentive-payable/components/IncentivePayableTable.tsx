import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, FormSection } from "@/shared/components/common";
import { formatAmount } from "@/shared/utils";
import type { IncentivePayableLine } from "../types/incentivePayable.types";

// Columns (Proposed: wireframe madhe nahit)
const columns: ColumnDef<IncentivePayableLine, unknown>[] = [
  { accessorKey: "agent", header: "Agent" },
  { accessorKey: "airline", header: "Airline" },
  { accessorKey: "sales", header: "Sales", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "incentivePercent", header: "Incentive %", meta: { align: "right" } },
  { accessorKey: "incentive", header: "Incentive", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
];

type Props = {
  rows: IncentivePayableLine[];
  loading?: boolean;
};

// Get details ne aalelya oli (fakt pahnyasathi; hisheb server cha)
export function IncentivePayableTable({ rows, loading }: Props) {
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
