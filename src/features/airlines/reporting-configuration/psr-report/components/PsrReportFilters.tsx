import type { UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import { PSR_TYPE_OPTIONS } from "../constants/psrReportConstants";
import type { PsrReportFilters, PsrReportLookups } from "../types/psrReport.types";

type Props = {
  form: UseFormReturn<PsrReportFilters>;
  lookups: PsrReportLookups;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Filters (ReportFilter: Show / Reset). VALIDATION: Phase 8 pasun band.
export function PsrReportFilters({ form, lookups, onShow, onReset, loading }: Props) {
  const { control } = form;
  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
      <FormField control={control} name="dateFrom" label="Date from" type="date" />
      <FormField control={control} name="dateTo" label="Date to" type="date" />
      <FormField control={control} name="station" label="Station" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
      <FormField control={control} name="psrType" label="PSR type" type="select" options={PSR_TYPE_OPTIONS} />
    </ReportFilter>
  );
}
