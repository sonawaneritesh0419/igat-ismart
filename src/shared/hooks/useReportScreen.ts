import { useForm, type DefaultValues, type FieldValues } from "react-hook-form";
import type { ApiModule, ApiRequest, QueryParams } from "@/shared/types";
import { useServerTable, type TableFilters } from "./useServerTable";

// Report / query screens (doc section 9): filters form + server table.
// Show dabla ki filters server la jatat; Reset ne sagla rikama.
// VALIDATION: Phase 8 pasun band (Date from / Date to niyam nantar).
export function useReportScreen<TFilters extends FieldValues, TRow>({
  defaultFilters,
  request,
  autoLoad = false,
  pageSize = 20,
  module,
}: {
  defaultFilters: TFilters;
  request: (params: QueryParams) => ApiRequest;
  autoLoad?: boolean;
  pageSize?: number;
  // Phase 14: kontya module cha report
  module?: ApiModule;
}) {
  const table = useServerTable<TRow>({ request, autoLoad, pageSize, module });
  const filterForm = useForm<TFilters>({ defaultValues: defaultFilters as DefaultValues<TFilters> });
  return {
    table,
    filterForm,
    applyFilters: filterForm.handleSubmit((values) => table.applyFilters(values as unknown as TableFilters)),
    resetFilters: () => {
      filterForm.reset(defaultFilters);
      table.reset();
    },
  };
}
