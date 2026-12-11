import type { UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import { TRANSACTION_TYPE_OPTIONS } from "../constants/dataListingConstants";
import type { DataListingFilters, DataListingLookups } from "../types/dataListing.types";

type Props = {
  form: UseFormReturn<DataListingFilters>;
  lookups: DataListingLookups;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Filters (ReportFilter: Show / Reset). VALIDATION: Phase 8 pasun band.
export function DataListingFilters({ form, lookups, onShow, onReset, loading }: Props) {
  const { control } = form;
  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="transactionType" label="Transaction type" type="select" options={TRANSACTION_TYPE_OPTIONS} />
      <FormField control={control} name="dateFrom" label="Date from" type="date" />
      <FormField control={control} name="dateTo" label="Date to" type="date" />
      <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
      <FormField control={control} name="creditCode" label="Credit code" />
      <FormField control={control} name="agentCode" label="Agent code" />
      <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
    </ReportFilter>
  );
}
