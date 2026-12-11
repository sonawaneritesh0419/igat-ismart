import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, FORTNIGHT_OPTIONS, GSA_OPTION_OPTIONS, MANIFEST_DATE_BASIS_OPTIONS, MONTH_OPTIONS, PREPAID_OR_COLLECT_OPTIONS } from "../constants/csrToAirlinesConstants";
import type { CsrToAirlinesFormValues, CsrToAirlinesLookups } from "../types/csrToAirlines.types";

type Props = {
  form: UseFormReturn<CsrToAirlinesFormValues>;
  lookups: CsrToAirlinesLookups;
  disabled?: boolean;
  onValidSubmit: (values: CsrToAirlinesFormValues) => void;
};

// CSR to airlines cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function CsrToAirlinesForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
        <FormField control={control} name="fortnight" label="Fortnight" type="select" options={FORTNIGHT_OPTIONS} />
        <FormField control={control} name="month" label="Month" type="select" options={MONTH_OPTIONS} />
        <FormField control={control} name="manifestDateBasis" label="Manifest date basis" type="select" options={MANIFEST_DATE_BASIS_OPTIONS} />
        <FormField control={control} name="prepaidOrCollect" label="Prepaid or collect" type="select" options={PREPAID_OR_COLLECT_OPTIONS} />
        <FormField control={control} name="gsaOption" label="GSA option" type="select" options={GSA_OPTION_OPTIONS} />
      </FormSection>
    </MasterForm>
  );
}
