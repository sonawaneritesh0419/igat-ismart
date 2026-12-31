import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, TransactionForm } from "@/shared/components/common";
import { CALCULATION_BASIS_OPTIONS, FORM_ID } from "../constants/adhocDealApprovalConstants";
import { AdhocDealSectors } from "./AdhocDealSectors";
import type { AdhocDealApprovalFormValues, AdhocDealApprovalLookups } from "../types/adhocDealApproval.types";

type Props = {
  form: UseFormReturn<AdhocDealApprovalFormValues>;
  lookups: AdhocDealApprovalLookups;
  disabled?: boolean;
  onValidSubmit: (values: AdhocDealApprovalFormValues) => void;
};

// Adhoc deal approval form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function AdhocDealApprovalForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  // Percentage is used with "Percentage", cost price with "Net net fare"
  const basis = useWatch({ control, name: "calculationBasis" });

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Deal">
        <FormField control={control} name="tourCode" label="Tour code" />
        <FormField control={control} name="fareBasis" label="Fare basis" />
        <FormField control={control} name="pnrNumber" label="PNR no." />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="validityFrom" label="Validity from" type="date" />
        <FormField control={control} name="validityTo" label="Validity to" type="date" />
        <FormField
          control={control} name="agent" label="Agent" type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
      </FormSection>

      <AdhocDealSectors form={form} disabled={disabled} />

      <FormSection title="Calculation basis">
        <FormField control={control} name="calculationBasis" label="Calculation basis" type="radio" options={CALCULATION_BASIS_OPTIONS} />
        <FormField control={control} name="percentage" label="Percentage" type="number" disabled={basis !== "PERCENTAGE"} />
        <FormField control={control} name="netOfIata" label="Net of IATA" type="checkbox" />
        <FormField control={control} name="costPrice" label="Cost price" type="amount" disabled={basis !== "NET_NET_FARE"} />
        <FormField control={control} name="stopoverCharges" label="Stopover charges" type="amount" />
        <FormField control={control} name="stopoverCount" label="Stopover count" type="number" />
        <FormField control={control} name="weekendCharges" label="Weekend charges" type="amount" />
      </FormSection>
    </TransactionForm>
  );
}
