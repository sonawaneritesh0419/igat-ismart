// Sale invoice: screen var vaparle janare types (doc section 6)
export type DebtorClassification = "AGENT" | "CORPORATE" | "WALKIN";
export type InvoiceType = "DOMESTIC" | "INTERNATIONAL";
export type SaleInvoiceStatus = "Draft" | "Pending" | "Approved";

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type SaleInvoiceFormValues = {
  invoiceDate: string;
  invoiceType: InvoiceType | "";
  costCentre: string;
  debtorClassification: DebtorClassification | "";
  debtorCode: string;
  bookedBy: string;
  remarks: string;
  fareCommissionable: string;
  nonCommissionableFare: string;
  handling: string;
  taxes: string;
  airlineGst: string;
};

// Screen var dakhavlele hisheb (backend parat mojto)
export type SaleInvoiceTotals = { total: string; netValue: string };

// Invoices list che filters
export type SaleInvoiceFilterValues = { dateFrom: string; dateTo: string; status: string };

// List madhli ek row
export type SaleInvoiceListRow = {
  invoiceNumber: string;
  invoiceDate: string;
  debtorCode: string;
  debtorName: string;
  netValue: string;
  status: SaleInvoiceStatus;
};

// Shevatcha save kelela invoice (Print sathi)
export type SavedSaleInvoice = SaleInvoiceListRow & {
  total: string;
  costCentreName?: string;
  values: SaleInvoiceFormValues;
};
