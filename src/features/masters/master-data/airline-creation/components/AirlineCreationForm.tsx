import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, STATUS_OPTIONS } from "../constants/airlineCreationConstants";
import type { AirlineCreationFormValues } from "../types/airlineCreation.types";

type Props = {
  form: UseFormReturn<AirlineCreationFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: AirlineCreationFormValues) => void;
};

// Airline creation form. Sections follow the boxes of the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function AirlineCreationForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Airline details">
        <FormField control={control} name="name" label="Name" />
        <FormField control={control} name="airlineCode" label="Airlines code" />
        <FormField control={control} name="ticketPrefix" label="Ticket prefix" />
        <FormField control={control} name="gsaCode" label="GSA code" />
        <FormField control={control} name="status" label="Status" type="radio" options={STATUS_OPTIONS} />
      </FormSection>

      <FormSection title="Airlines check digit">
        <FormField control={control} name="passengerCheckDigit" label="Pax" type="number" />
        <FormField control={control} name="cargoCheckDigit" label="Cargo" type="number" />
      </FormSection>

      <FormSection title="Contact">
        <FormField control={control} name="address" label="Address" />
        <FormField control={control} name="addressLine2" label="Address line 2" />
        <FormField control={control} name="contactPerson" label="Contact person" />
        <FormField control={control} name="email" label="Email" />
        <FormField control={control} name="telephone" label="Telephone no." />
      </FormSection>

      <FormSection title="Commissions: Pax (%)">
        <FormField control={control} name="passengerIata" label="IATA (%)" type="number" />
        <FormField control={control} name="viaa" label="Vusa (%)" type="number" />
        <FormField control={control} name="gsaCommission" label="GSA (%)" type="number" />
        <FormField control={control} name="vusaComponentsRequired" label="Vusa components required" type="checkbox" />
      </FormSection>

      <FormSection title="Commissions: Cargo (%)">
        <FormField control={control} name="cargoIata" label="IATA (%)" type="number" />
        <FormField control={control} name="cargoGsaCommission" label="GSA commission: Airlines (%)" type="number" />
        <FormField control={control} name="otherCommission" label="GSA commission: Others (%)" type="number" />
      </FormSection>

      <FormSection title="RM and PM">
        <FormField control={control} name="rm1" label="RM 1" />
        <FormField control={control} name="rm2" label="RM 2" />
        <FormField control={control} name="rm3" label="RM 3" />
        <FormField control={control} name="pm1" label="PM 1" />
        <FormField control={control} name="pm2" label="PM 2" />
        <FormField control={control} name="pm3" label="PM 3" />
      </FormSection>

      <FormSection title="Void and PTA charges">
        <FormField control={control} name="voidChargesMandatory" label="Void charges mandatory" type="checkbox" />
        <FormField control={control} name="voidCharges" label="Void charges" type="amount" />
        <FormField control={control} name="ptaChargesMandatory" label="PTA charges mandatory" type="checkbox" />
        <FormField control={control} name="ptaCharges" label="PTA" type="amount" />
        <FormField control={control} name="cargoVoid" label="Cargo void" type="amount" />
      </FormSection>

      <FormSection title="Setup">
        <FormField control={control} name="reissueCharges" label="Reissue charges" type="checkbox" />
        <FormField control={control} name="tdsSlabs" label="TDS slabs" type="checkbox" />
        <FormField control={control} name="taxes" label="Taxes" type="checkbox" />
        <FormField control={control} name="sunGlCodes" label="SUN G.L codes" type="checkbox" />
        <FormField control={control} name="spaLinking" label="SPA linking" type="checkbox" />
        <FormField control={control} name="psrReporting" label="PSR reporting" type="checkbox" />
      </FormSection>

      <FormSection title="Cargo related">
        <FormField control={control} name="dueCarrier" label="Due carrier" type="checkbox" />
        <FormField control={control} name="cargoRateTypes" label="Rate types" type="checkbox" />
        <FormField control={control} name="sequentialAirwayReporting" label="Sequential airway reporting" type="checkbox" />
        <FormField control={control} name="csrReportingAsPerManifest" label="CSR reporting according to manifest" type="checkbox" />
      </FormSection>
    </MasterForm>
  );
}
