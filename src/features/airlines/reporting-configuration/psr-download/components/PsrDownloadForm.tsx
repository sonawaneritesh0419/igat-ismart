import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, FORTNIGHT_OPTIONS, MONTH_OPTIONS, SALE_OR_REFUND_OPTIONS } from "../constants/psrDownloadConstants";
import type { PsrDownloadFormValues, PsrDownloadLookups } from "../types/psrDownload.types";

type Props = {
  form: UseFormReturn<PsrDownloadFormValues>;
  lookups: PsrDownloadLookups;
  disabled?: boolean;
  onValidSubmit: (values: PsrDownloadFormValues) => void;
};

// PSR download cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function PsrDownloadForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="fortnight" label="Fortnight" type="select" options={FORTNIGHT_OPTIONS} />
        <FormField control={control} name="month" label="Month" type="select" options={MONTH_OPTIONS} />
        <FormField control={control} name="saleOrRefund" label="Sale or refund" type="select" options={SALE_OR_REFUND_OPTIONS} />
      </FormSection>
    </MasterForm>
  );
}
