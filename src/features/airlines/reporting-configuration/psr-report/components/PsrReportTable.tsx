import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/shared/components/common";
import type { ServerTable } from "@/shared/hooks";
import { formatAmount } from "@/shared/utils";
import type { PsrReportRow } from "../types/psrReport.types";

// Columns (Proposed: wireframe madhe nahit)
const columns: ColumnDef<PsrReportRow, unknown>[] = [
  { accessorKey: "ticketNumber", header: "Ticket number" },
  { accessorKey: "agent", header: "Agent" },
  { accessorKey: "airline", header: "Airline" },
  { accessorKey: "fare", header: "Fare", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "tax", header: "Tax", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
  { accessorKey: "commission", header: "Commission", meta: { align: "right" } },
  { accessorKey: "netAmount", header: "Net amount", meta: { align: "right" }, cell: ({ getValue }) => formatAmount(getValue() as string) },
];

export function PsrReportTable({ table }: { table: ServerTable<PsrReportRow> }) {
  return (
    <DataTable
      columns={columns}
      serverTable={table}
      caption="PSR report"
      getRowId={(row) => row.id}
    />
  );
}
