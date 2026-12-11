import type { SaleInvoiceStatus } from "../types/saleInvoice.types";

// Invoice chi sthiti (Proposed: backend kadhun nakki karavi)
export const SALE_INVOICE_STATUSES: readonly SaleInvoiceStatus[] = ["Draft", "Pending", "Approved"];

export const SALE_INVOICE_STATUS_OPTIONS = SALE_INVOICE_STATUSES.map((status) => ({ value: status, label: status }));
