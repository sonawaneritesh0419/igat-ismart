import { useState } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import { Landmark } from "lucide-react";
import { Button, FormField, FormSection, MasterForm } from "@/shared/components/common";
import {
  AGENT_ACTIVITY_OPTIONS,
  CREDIT_PERIOD_OPTIONS,
  FORM_ID,
  PAX_HANDLING_OPTIONS,
  TYPE_OPTIONS,
} from "../constants/debtorCreationConstants";
import type { BankDetailsValues, DebtorCreationFormValues, DebtorCreationLookups } from "../types/debtorCreation.types";
import { BankDetailsDialog } from "./BankDetailsDialog";

type Props = {
  form: UseFormReturn<DebtorCreationFormValues>;
  lookups: DebtorCreationLookups;
  disabled?: boolean;
  onValidSubmit: (values: DebtorCreationFormValues) => void;
};

// Debtor creation form. Sections follow the boxes of the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function DebtorCreationForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const [bankOpen, setBankOpen] = useState(false);
  // Watch the bank fields to show a short summary beside the button
  const [bankName, bankBranch, bankSortingCode, bankAccountNo] = useWatch({
    control,
    name: ["bankName", "bankBranch", "bankSortingCode", "bankAccountNo"],
  });
  const bankValues: BankDetailsValues = { bankName, bankBranch, bankSortingCode, bankAccountNo };
  const bankSummary = [bankName, bankAccountNo && `A/C ${bankAccountNo}`].filter(Boolean).join(", ");

  // Copy the dialog values into the debtor form (marked as changed)
  const applyBankDetails = (values: BankDetailsValues) => {
    for (const [key, value] of Object.entries(values) as [keyof BankDetailsValues, string][]) {
      form.setValue(key, value, { shouldDirty: true });
    }
  };

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Debtor details">
        <FormField control={control} name="type" label="Type" type="select" options={TYPE_OPTIONS} />
        <FormField control={control} name="iataCode" label="IATA code" />
        <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
        <FormField control={control} name="interGroup" label="Inter group" />
        <FormField control={control} name="interGroupLine2" label="Inter group (line 2)" />
        <FormField control={control} name="pan" label="PAN no." />
        <FormField control={control} name="groupCode" label="Group code" />
        <FormField control={control} name="groupCodeLine2" label="Group code (line 2)" />
        <FormField control={control} name="nonCompany" label="Non company" type="checkbox" />
        <FormField control={control} name="agentActivity" label="Agent activity" type="radio" options={AGENT_ACTIVITY_OPTIONS} wide />
      </FormSection>

      <FormSection title="Correspondence details">
        <FormField control={control} name="name" label="Name" />
        <FormField control={control} name="address" label="Address" />
        <FormField control={control} name="addressLine2" label="Address line 2" />
        <FormField control={control} name="city" label="City" />
        <FormField control={control} name="pincode" label="Pincode" />
        <FormField control={control} name="email" label="Email" />
        <FormField control={control} name="changeAddressAtBilling" label="Change address at the time of billing" type="checkbox" wide />
      </FormSection>

      <FormSection title="Contact details">
        <FormField control={control} name="contactPerson" label="Person" />
        <FormField control={control} name="designation" label="Designation" />
        <FormField control={control} name="telephoneResidence" label="Telephone: residence" />
        <FormField control={control} name="telephone" label="Telephone: office" />
        <FormField control={control} name="mobile" label="Telephone: mobile" />
        <FormField control={control} name="telephoneAlternate" label="Telephone: alternate" />
      </FormSection>

      <FormSection title="Accounts">
        <FormField control={control} name="openingBalance" label="Opening balance" type="amount" />
        <FormField control={control} name="creditLimit" label="Credit limit" type="amount" />
        <FormField control={control} name="creditPeriod" label="Credit period" type="select" options={CREDIT_PERIOD_OPTIONS} />
        <FormField control={control} name="creditDay" label="Day" type="number" />
        <FormField control={control} name="form16Tds" label="Form16 TDS" />
        <FormField control={control} name="form16TdsLine2" label="Form16 TDS (line 2)" />
        <FormField control={control} name="cargoVoid" label="Cargo void" type="amount" />
        <FormField control={control} name="serviceTaxApplicable" label="Service tax applicable" type="checkbox" />
        <FormField control={control} name="tdsSlabs" label="TDS slabs" type="checkbox" />
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" icon={Landmark} label="Bank details" disabled={disabled} onClick={() => setBankOpen(true)} />
          <span className="text-sm text-muted-foreground">{bankSummary || "Not entered"}</span>
        </div>
      </FormSection>

      <FormSection title="Handling">
        <FormField control={control} name="paxHandling" label="Pax" type="radio" options={PAX_HANDLING_OPTIONS} />
        <FormField control={control} name="handling" label="Cargo handling (% on airlines proration)" type="number" />
        <FormField control={control} name="cruisePrincipleWise" label="Cruise: principle wise" type="checkbox" />
        <FormField control={control} name="cruiseSellingAgent" label="Cruise: cruise selling agent" type="checkbox" />
      </FormSection>
      {bankOpen && (
        <BankDetailsDialog initialValues={bankValues} onClose={() => setBankOpen(false)} onApply={applyBankDetails} />
      )}
    </MasterForm>
  );
}
