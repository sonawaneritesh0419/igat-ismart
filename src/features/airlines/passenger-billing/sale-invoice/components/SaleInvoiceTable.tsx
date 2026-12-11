import { DataTable } from "@/shared/components/common";
import type { ServerTable } from "@/shared/hooks";
import { saleInvoiceColumns } from "../constants/saleInvoiceColumns";
import type { SaleInvoiceListRow } from "../types/saleInvoice.types";

// Invoices list: server paging / sort (browser sagle rows kadhich ghet nahi)
export function SaleInvoiceTable({ table }: { table: ServerTable<SaleInvoiceListRow> }) {
  return (
    <DataTable
      columns={saleInvoiceColumns}
      serverTable={table}
      caption="Sale invoices"
      getRowId={(row) => row.invoiceNumber}
    />
  );
}
