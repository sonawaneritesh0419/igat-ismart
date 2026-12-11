import type { UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import { DOCUMENT_TYPE_OPTIONS, TYPE_OPTIONS } from "../constants/reprintConstants";
import type { ReprintFilters } from "../types/reprint.types";

type Props = {
  form: UseFormReturn<ReprintFilters>;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Filters (ReportFilter: Show / Reset). VALIDATION: Phase 8 pasun band.
export function ReprintFilters({ form, onShow, onReset, loading }: Props) {
  const { control } = form;
  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="documentType" label="Document type" type="select" options={DOCUMENT_TYPE_OPTIONS} />
      <FormField control={control} name="documentNumber" label="Document number" />
      <FormField control={control} name="type" label="Type" type="select" options={TYPE_OPTIONS} />
    </ReportFilter>
  );
}
