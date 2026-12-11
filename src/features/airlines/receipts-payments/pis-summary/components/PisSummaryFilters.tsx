import type { UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import { REPORT_TYPE_OPTIONS } from "../constants/pisSummaryConstants";
import type { PisSummaryFilters, PisSummaryLookups } from "../types/pisSummary.types";

type Props = {
  form: UseFormReturn<PisSummaryFilters>;
  lookups: PisSummaryLookups;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Filters (ReportFilter: Show / Reset). VALIDATION: Phase 8 pasun band.
export function PisSummaryFilters({ form, lookups, onShow, onReset, loading }: Props) {
  const { control } = form;
  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="dateFrom" label="Date from" type="date" />
      <FormField control={control} name="dateTo" label="Date to" type="date" />
      <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
      <FormField control={control} name="reportType" label="Report type" type="select" options={REPORT_TYPE_OPTIONS} />
    </ReportFilter>
  );
}
