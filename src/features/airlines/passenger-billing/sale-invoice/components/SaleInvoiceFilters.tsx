import type { UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import { SALE_INVOICE_STATUS_OPTIONS } from "../constants/saleInvoiceStatus";
import type { SaleInvoiceFilterValues } from "../types/saleInvoice.types";

type Props = {
  form: UseFormReturn<SaleInvoiceFilterValues>;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Invoices list che filters (ReportFilter: Show / Reset)
export function SaleInvoiceFilters({ form, onShow, onReset, loading }: Props) {
  return (
    <ReportFilter title="Find sale invoices" onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={form.control} name="dateFrom" label="Date from" type="date" />
      <FormField control={form.control} name="dateTo" label="Date to" type="date" />
      <FormField control={form.control} name="status" label="Status" type="select" options={SALE_INVOICE_STATUS_OPTIONS} />
    </ReportFilter>
  );
}
