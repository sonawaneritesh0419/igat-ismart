import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, ZONE_OPTIONS } from "../constants/zoneEntryConstants";
import type { ZoneEntryFormValues, ZoneEntryLookups } from "../types/zoneEntry.types";
import { CityCodeList } from "./CityCodeList";

type Props = {
  form: UseFormReturn<ZoneEntryFormValues>;
  lookups: ZoneEntryLookups;
  disabled?: boolean;
  onValidSubmit: (values: ZoneEntryFormValues) => void;
};

// Zone entry form. Order follows the old system screen: Zone, Airline, Tour code, then city codes.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function ZoneEntryForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Zone details">
        <FormField control={control} name="zone" label="Zone" type="select" options={ZONE_OPTIONS} />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="tourCode" label="Tour code" />
      </FormSection>
      <CityCodeList form={form} disabled={disabled} />
    </MasterForm>
  );
}
