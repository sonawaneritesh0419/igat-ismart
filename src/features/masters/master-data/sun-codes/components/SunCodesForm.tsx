import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/sunCodesConstants";
import type { SunCodesFormValues } from "../types/sunCodes.types";

type Props = {
  form: UseFormReturn<SunCodesFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: SunCodesFormValues) => void;
};

// SUN codes cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function SunCodesForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="SUN codes">
        <FormField control={control} name="walkInHandlingCode" label="Walk-in handling code" />
        <FormField control={control} name="tds194HCode" label="194H code" />
        <FormField control={control} name="airlineSubsidiaryCode" label="Airline subsidiary code" />
        <FormField control={control} name="airlineControlCode" label="Airline control code" />
        <FormField control={control} name="saleServiceCode" label="Sale service code" />
        <FormField control={control} name="refundServiceCode" label="Refund service code" />
        <FormField control={control} name="voidServiceCode" label="Void service code" />
        <FormField control={control} name="agentHandlingCode" label="Agent handling code" />
        <FormField control={control} name="iataCommissionCode" label="IATA commission code" />
        <FormField control={control} name="orCommissionCode" label="OR commission code" />
        <FormField control={control} name="gsaCommissionCode" label="GSA commission code" />
        <FormField control={control} name="cargoIataCode" label="Cargo IATA code" />
        <FormField control={control} name="cargoGsaCode" label="Cargo GSA code" />
        <FormField control={control} name="cargoIncentiveReceivable" label="Cargo incentive receivable" />
      </FormSection>
    </MasterForm>
  );
}
