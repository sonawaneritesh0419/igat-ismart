import type { UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import { DOCUMENT_TYPE_OPTIONS } from "../constants/reprintConstants";
import type { ReprintFilters, ReprintLookups } from "../types/reprint.types";

type Props = {
  form: UseFormReturn<ReprintFilters>;
  lookups: ReprintLookups;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Filters (ReportFilter: Show / Reset). VALIDATION: Phase 8 pasun band.
export function ReprintFilters({ form, lookups, onShow, onReset, loading }: Props) {
  const { control } = form;
  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="documentType" label="Document type" type="select" options={DOCUMENT_TYPE_OPTIONS} />
      <FormField control={control} name="documentNumber" label="Document number" />
      <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
    </ReportFilter>
  );
}
