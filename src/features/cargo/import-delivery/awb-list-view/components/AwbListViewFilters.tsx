import type { UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import { SEARCH_OPTION_OPTIONS } from "../constants/awbListViewConstants";
import type { AwbListViewFilters } from "../types/awbListView.types";

type Props = {
  form: UseFormReturn<AwbListViewFilters>;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Filters (ReportFilter: Show / Reset). VALIDATION: Phase 8 pasun band.
export function AwbListViewFilters({ form, onShow, onReset, loading }: Props) {
  const { control } = form;
  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading} showLabel="View AWB">
      <FormField control={control} name="dateFrom" label="Date from" type="date" />
      <FormField control={control} name="dateTo" label="Date to" type="date" />
      <FormField control={control} name="searchOption" label="Search option" type="select" options={SEARCH_OPTION_OPTIONS} />
      <FormField control={control} name="awbNumber" label="AWB number" />
    </ReportFilter>
  );
}
