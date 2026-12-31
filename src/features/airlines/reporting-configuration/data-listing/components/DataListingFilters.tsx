import { type UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import { ALL_AIRLINES, ALL_LOCATIONS, TRANSACTION_TYPE_OPTIONS } from "../constants/dataListingConstants";
import type { DataListingFilters, DataListingLookups } from "../types/dataListing.types";

type Props = {
  form: UseFormReturn<DataListingFilters>;
  lookups: DataListingLookups;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Filters as on the old screen (ReportFilter gives Show / Reset). VALIDATION: off from Phase 8.
export function DataListingFilters({ form, lookups, onShow, onReset, loading }: Props) {
  const { control } = form;

  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="transactionType" label="Transaction type" type="select" options={TRANSACTION_TYPE_OPTIONS} />
      <FormField control={control} name="dateFrom" label="Date from" type="date" />
      <FormField control={control} name="dateTo" label="Date to" type="date" />
      <FormField control={control} name="location" label="Location" type="select" options={[ALL_LOCATIONS, ...lookups.locations.options]} loading={lookups.locations.loading} />
      <FormField control={control} name="creditCode1" label="Credit code 1" type="select" options={lookups.debtors.options} loading={lookups.debtors.loading} />
      <FormField control={control} name="creditCode2" label="Credit code 2" type="select" options={lookups.debtors.options} loading={lookups.debtors.loading} />
      <FormField control={control} name="creditCode3" label="Credit code 3" type="select" options={lookups.debtors.options} loading={lookups.debtors.loading} />
      <FormField control={control} name="jetstarAgent" label="Jetstar agent" type="select" options={lookups.agents.options} loading={lookups.agents.loading} placeholder="-Select-" />
      <FormField control={control} name="airline" label="Airlines" type="select" options={[ALL_AIRLINES, ...lookups.airlines.options]} loading={lookups.airlines.loading} />
    </ReportFilter>
  );
}
