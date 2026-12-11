import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, FormSection } from "@/shared/components/common";
import { formatDisplayDate } from "@/shared/utils";
import type { ReceivedStockRow } from "../types/ticketInventoryReceipt.types";

const columns: ColumnDef<ReceivedStockRow, unknown>[] = [
  { accessorKey: "receiptNumber", header: "Receipt" },
  { accessorKey: "receiptDate", header: "Date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "airlineCode", header: "Airline" },
  { accessorKey: "prefix", header: "Prefix" },
  { accessorKey: "seriesFrom", header: "Series from", meta: { align: "right" } },
  { accessorKey: "seriesTo", header: "Series to", meta: { align: "right" } },
  { accessorKey: "total", header: "Total", meta: { align: "right" } },
];

// Ya session madhe save kelele receipts (fakt ya browser madhe; reload la jatat)
export function TicketInventoryReceiptTable({ rows }: { rows: ReceivedStockRow[] }) {
  if (rows.length === 0) return null;
  return (
    <FormSection title="Received in this session" grid={false}>
      <DataTable columns={columns} data={rows} getRowId={(row) => row.receiptNumber} />
    </FormSection>
  );
}
