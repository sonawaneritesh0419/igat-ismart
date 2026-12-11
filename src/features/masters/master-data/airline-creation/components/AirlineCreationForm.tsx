import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, STATUS_OPTIONS } from "../constants/airlineCreationConstants";
import type { AirlineCreationFormValues } from "../types/airlineCreation.types";

type Props = {
  form: UseFormReturn<AirlineCreationFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: AirlineCreationFormValues) => void;
};

// Airline creation cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function AirlineCreationForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Airline details">
        <FormField control={control} name="name" label="Name" />
        <FormField control={control} name="airlineCode" label="Airline code" />
        <FormField control={control} name="ticketPrefix" label="Ticket prefix" />
        <FormField control={control} name="passengerCheckDigit" label="Passenger check digit" type="number" />
        <FormField control={control} name="cargoCheckDigit" label="Cargo check digit" type="number" />
        <FormField control={control} name="status" label="Status" type="select" options={STATUS_OPTIONS} />
        <FormField control={control} name="gsaCode" label="GSA code" />
      </FormSection>
      <FormSection title="Contact">
        <FormField control={control} name="address" label="Address" type="textarea" wide />
        <FormField control={control} name="contactPerson" label="Contact person" />
        <FormField control={control} name="email" label="Email" />
        <FormField control={control} name="telephone" label="Telephone" />
      </FormSection>
      <FormSection title="Commission (%)">
        <FormField control={control} name="passengerIata" label="Passenger IATA" type="number" />
        <FormField control={control} name="viaa" label="VIAA" type="number" />
        <FormField control={control} name="gsaCommission" label="GSA commission" type="number" />
        <FormField control={control} name="cargoIata" label="Cargo IATA" type="number" />
        <FormField control={control} name="cargoGsaCommission" label="Cargo GSA commission" type="number" />
        <FormField control={control} name="otherCommission" label="Other commission" type="number" />
      </FormSection>
      <FormSection title="Charges and setup">
        <FormField control={control} name="voidCharges" label="Void charges" type="amount" />
        <FormField control={control} name="ptaCharges" label="PTA charges" type="amount" />
        <FormField control={control} name="reissueCharges" label="Reissue charges" type="amount" />
        <FormField control={control} name="taxes" label="Taxes" type="checkbox" />
        <FormField control={control} name="sunGlCodes" label="SUN GL codes" type="checkbox" />
        <FormField control={control} name="psrReporting" label="PSR reporting" type="checkbox" />
        <FormField control={control} name="cargoRateTypes" label="Cargo rate types" type="checkbox" />
      </FormSection>
    </MasterForm>
  );
}
