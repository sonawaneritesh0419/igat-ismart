import { useWatch, type UseFormReturn } from "react-hook-form";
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

// Filters as in the old screen (ReportFilter gives Show / Reset). VALIDATION: off from Phase 8.
export function PisSummaryFilters({ form, lookups, onShow, onReset, loading }: Props) {
  const { control } = form;
  // "All location" ticked: the location dropdown is not needed
  const allLocations = useWatch({ control, name: "allLocations" });

  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="dateFrom" label="Date from" type="date" />
      <FormField control={control} name="dateTo" label="Date to" type="date" />
      <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} disabled={allLocations} />
      <FormField control={control} name="allLocations" label="All location" type="checkbox" />
      <FormField control={control} name="reportType" label="Select report type" type="radio" options={REPORT_TYPE_OPTIONS} />
    </ReportFilter>
  );
}
