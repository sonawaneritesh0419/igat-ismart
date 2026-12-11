import type { UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import { PARAMETER_SELECTION_OPTIONS } from "../constants/queryConstants";
import type { QueryFilters } from "../types/query.types";

type Props = {
  form: UseFormReturn<QueryFilters>;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Filters (ReportFilter: Show / Reset). VALIDATION: Phase 8 pasun band.
export function QueryFilters({ form, onShow, onReset, loading }: Props) {
  const { control } = form;
  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="parameterSelection" label="Parameter selection" type="select" options={PARAMETER_SELECTION_OPTIONS} />
      <FormField control={control} name="document" label="Document" />
    </ReportFilter>
  );
}
