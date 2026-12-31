import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import { DOCUMENT_OPTIONS, PARAMETER_SELECTION_OPTIONS } from "../constants/queryConstants";
import type { QueryFilters } from "../types/query.types";

type Props = {
  form: UseFormReturn<QueryFilters>;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Filters as on the old screen (ReportFilter gives Show / Reset). VALIDATION: off from Phase 8.
export function QueryFilters({ form, onShow, onReset, loading }: Props) {
  const { control } = form;
  // The document list depends on the parameter selection
  const parameter = useWatch({ control, name: "parameterSelection" });

  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="parameterSelection" label="Parameter selection" type="select" options={PARAMETER_SELECTION_OPTIONS} />
      <FormField control={control} name="document" label="Document" type="radio" options={DOCUMENT_OPTIONS[parameter] ?? []} wide />
    </ReportFilter>
  );
}
