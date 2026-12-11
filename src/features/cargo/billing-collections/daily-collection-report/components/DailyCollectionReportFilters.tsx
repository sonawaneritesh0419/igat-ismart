import type { UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import { PAYMENT_TYPE_OPTIONS } from "../constants/dailyCollectionReportConstants";
import type { DailyCollectionReportFilters, DailyCollectionReportLookups } from "../types/dailyCollectionReport.types";

type Props = {
  form: UseFormReturn<DailyCollectionReportFilters>;
  lookups: DailyCollectionReportLookups;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Filters (ReportFilter: Show / Reset). VALIDATION: Phase 8 pasun band.
export function DailyCollectionReportFilters({ form, lookups, onShow, onReset, loading }: Props) {
  const { control } = form;
  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="date" label="Date" type="date" />
      <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
      <FormField control={control} name="user" label="User" type="select" options={lookups.employees.options} loading={lookups.employees.loading} />
      <FormField control={control} name="paymentType" label="Payment type" type="select" options={PAYMENT_TYPE_OPTIONS} />
      <FormField control={control} name="allUsers" label="All users" type="checkbox" />
    </ReportFilter>
  );
}
