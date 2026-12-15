import { useForm } from "react-hook-form";
import { useServerTable } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { saleInvoiceApi } from "../api/saleInvoiceApi";
import type { SaleInvoiceFilterValues, SaleInvoiceListRow } from "../types/saleInvoice.types";

const filterDefaults: SaleInvoiceFilterValues = { dateFrom: "", dateTo: "", status: "" };

// Invoices list (Proposed): paging, sort, filters server var (doc section 9)
// VALIDATION: Phase 8 pasun band (Date from / Date to cha niyam nantar)
export function useSaleInvoiceList() {
  const table = useServerTable<SaleInvoiceListRow>({
    module: AIRLINES_API_MODULE,
    key: "invoices",
    request: saleInvoiceApi.list,
    autoLoad: true,
    pageSize: 10,
  });
  const filterForm = useForm<SaleInvoiceFilterValues>({ defaultValues: filterDefaults });

  return {
    table,
    filterForm,
    // Rikame filters cleanParams kadhun takto
    applyFilters: filterForm.handleSubmit((values) => table.applyFilters(values)),
    resetFilters: () => {
      filterForm.reset(filterDefaults);
      table.reset();
    },
  };
}
