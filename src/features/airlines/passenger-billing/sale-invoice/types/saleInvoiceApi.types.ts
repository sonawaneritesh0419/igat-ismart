import type { DebtorClassification, InvoiceType, SaleInvoiceListRow } from "./saleInvoice.types";

// Backend la janari body (doc section 6). Total / Net pathvat nahi: backend mojto.
export type SaleInvoiceSaveRequest = {
  invoiceDate: string;
  invoiceType: InvoiceType | "";
  costCentre: string;
  debtorClassification: DebtorClassification | "";
  debtorCode: string;
  bookedBy?: string;
  remarks?: string;
  fareCommissionable: string;
  nonCommissionableFare?: string;
  handling?: string;
  taxes?: string;
  airlineGst?: string;
};

// 201 Created
export type SaleInvoiceSaveResponse = SaleInvoiceListRow & { total: string };
