import { type UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import { ALL_LOCATIONS, PSR_TYPE_OPTIONS, STATION_GROUP_OPTIONS, STATION_OPTIONS } from "../constants/psrReportConstants";
import type { PsrReportFilters, PsrReportLookups } from "../types/psrReport.types";

type Props = {
  form: UseFormReturn<PsrReportFilters>;
  lookups: PsrReportLookups;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Filters as on the old screen (ReportFilter gives Show / Reset). VALIDATION: off from Phase 8.
export function PsrReportFilters({ form, lookups, onShow, onReset, loading }: Props) {
  const { control } = form;

  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
      <FormField control={control} name="dateFrom" label="Date from" type="date" />
      <FormField control={control} name="dateTo" label="Date to" type="date" />
      <FormField control={control} name="location" label="Location" type="select" options={[ALL_LOCATIONS, ...lookups.locations.options]} loading={lookups.locations.loading} />
      <FormField control={control} name="station" label="Station" type="select" options={STATION_OPTIONS} />
      <FormField control={control} name="stationGroup" label="Station group" type="select" options={STATION_GROUP_OPTIONS} />
      <FormField control={control} name="psrType" label="PSR type" type="select" options={PSR_TYPE_OPTIONS} />
    </ReportFilter>
  );
}
