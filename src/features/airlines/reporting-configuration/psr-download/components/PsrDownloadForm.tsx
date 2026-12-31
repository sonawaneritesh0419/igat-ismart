import { type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORTNIGHT_OPTIONS, MONTH_OPTIONS, SALE_OR_REFUND_OPTIONS } from "@/features/airlines/shared/constants/periodOptions";
import { FORM_ID } from "../constants/psrDownloadConstants";
import type { PsrDownloadFormValues, PsrDownloadLookups } from "../types/psrDownload.types";

type Props = {
  form: UseFormReturn<PsrDownloadFormValues>;
  lookups: PsrDownloadLookups;
  disabled?: boolean;
  onValidSubmit: (values: PsrDownloadFormValues) => void;
};

// PSR download form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function PsrDownloadForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="PSR download">
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="fortnight" label="Fortnight" type="select" options={FORTNIGHT_OPTIONS} />
        <FormField control={control} name="month" label="Month" type="select" options={MONTH_OPTIONS} />
        <FormField control={control} name="saleOrRefund" label="Get details" type="radio" options={SALE_OR_REFUND_OPTIONS} />
      </FormSection>
    </MasterForm>
  );
}
