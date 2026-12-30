import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, FormSection } from "@/shared/components/common";
import { formatAmount } from "@/shared/utils";
import type { ChargeSlipStatementLine } from "../types/chargeSlipStatement.types";

// Columns as in the old screen; "Tag" is the row selection checkbox
const columns: ColumnDef<ChargeSlipStatementLine, unknown>[] = [
  { accessorKey: "chargeSlipNumber", header: "Charge slip no." },
  { accessorKey: "cardNumber", header: "C.card no." },
  { accessorKey: "validUpto", header: "Valid upto" },
  { accessorKey: "agent", header: "Agent" },
  { accessorKey: "amount", header: "Amount", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "approvalCode", header: "Approval code" },
  { accessorKey: "approvalTakenBy", header: "Approval taken by" },
];

type Props = {
  rows: ChargeSlipStatementLine[];
  loading?: boolean;
  onSelectionChange: (rows: ChargeSlipStatementLine[]) => void;
};

// Charge slips from Get details: tag the ones to put in the statement
export function ChargeSlipStatementTable({ rows, loading, onSelectionChange }: Props) {
  return (
    <FormSection title="Charge slips (tag to include)" grid={false}>
      <DataTable
        columns={columns}
        data={rows}
        loading={loading}
        getRowId={(row) => row.id}
        emptyMessage="Press Get details to load the charge slips."
        enableRowSelection
        onSelectionChange={onSelectionChange}
      />
    </FormSection>
  );
}
