import { createElement } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { StatusIndicator } from "@/shared/components/common";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import type { SaleInvoiceListRow } from "../types/saleInvoice.types";

// Invoices list che columns. Sort server var hoto (column id = sortBy).
export const saleInvoiceColumns: ColumnDef<SaleInvoiceListRow, unknown>[] = [
  { accessorKey: "invoiceNumber", header: "Invoice number" },
  { accessorKey: "invoiceDate", header: "Date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "debtorName", header: "Debtor", enableSorting: false },
  {
    accessorKey: "netValue",
    header: "Net value",
    meta: { align: "right" },
    cell: ({ getValue }) => formatAmount(getValue() as string),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => createElement(StatusIndicator, { status: getValue() as string }),
  },
];
