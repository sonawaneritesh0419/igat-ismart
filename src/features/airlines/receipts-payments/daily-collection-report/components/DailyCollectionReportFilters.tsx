import { useWatch, type UseFormReturn } from "react-hook-form";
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

// Filters as in the old screen (ReportFilter gives Show / Reset). VALIDATION: off from Phase 8.
export function DailyCollectionReportFilters({ form, lookups, onShow, onReset, loading }: Props) {
  const { control } = form;
  // "All users" ticked: the user dropdown is not needed
  const allUsers = useWatch({ control, name: "allUsers" });

  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="date" label="Date" type="date" />
      <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
      <FormField control={control} name="user" label="User" type="select" options={lookups.employees.options} loading={lookups.employees.loading} disabled={allUsers} />
      <FormField control={control} name="paymentType" label="Type" type="radio" options={PAYMENT_TYPE_OPTIONS} />
      <FormField control={control} name="allUsers" label="All users" type="checkbox" />
    </ReportFilter>
  );
}
