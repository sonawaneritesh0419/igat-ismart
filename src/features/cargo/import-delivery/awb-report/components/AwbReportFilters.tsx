import type { UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import { DATE_BASIS_OPTIONS, SEARCH_OPTION_OPTIONS } from "../constants/awbReportConstants";
import type { AwbReportFilters, AwbReportLookups } from "../types/awbReport.types";

type Props = {
  form: UseFormReturn<AwbReportFilters>;
  lookups: AwbReportLookups;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Filters (ReportFilter: Show / Reset). VALIDATION: Phase 8 pasun band.
export function AwbReportFilters({ form, lookups, onShow, onReset, loading }: Props) {
  const { control } = form;
  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="searchOption" label="Search option" type="select" options={SEARCH_OPTION_OPTIONS} />
      <FormField control={control} name="dateFrom" label="Date from" type="date" />
      <FormField control={control} name="dateTo" label="Date to" type="date" />
      <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
      <FormField control={control} name="dateBasis" label="Date basis" type="select" options={DATE_BASIS_OPTIONS} />
    </ReportFilter>
  );
}
