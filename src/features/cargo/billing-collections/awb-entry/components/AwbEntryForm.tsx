import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, AWB_TYPE_OPTIONS, PREPAID_OR_COLLECT_OPTIONS, RATE_TYPE_OPTIONS } from "../constants/awbEntryConstants";
import type { AwbEntryFormValues, AwbEntryLookups } from "../types/awbEntry.types";
import { calculateAwbEntry } from "../utils/awbEntryHelpers";

type Props = {
  form: UseFormReturn<AwbEntryFormValues>;
  lookups: AwbEntryLookups;
  disabled?: boolean;
  onValidSubmit: (values: AwbEntryFormValues) => void;
};

// AWB entry cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function AwbEntryForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const totals = calculateAwbEntry(useWatch({ control }));

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Invoice details">
        <ReadOnlyField label="Invoice number" value="Generated on save" />
        <FormField control={control} name="date" label="Date" type="date" />
        <FormField control={control} name="awbNumber" label="AWB number" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField
          control={control} name="agent" label="Agent"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="passport" label="Passport" />
      </FormSection>
      <FormSection title="Shipper and consignee">
        <FormField control={control} name="shipperName" label="Shipper name" />
        <FormField control={control} name="shipperAddress" label="Shipper address" type="textarea" wide />
        <FormField control={control} name="consigneeName" label="Consignee name" />
        <FormField control={control} name="consigneeAddress" label="Consignee address" type="textarea" wide />
      </FormSection>
      <FormSection title="Shipment">
        <FormField control={control} name="awbType" label="AWB type" type="select" options={AWB_TYPE_OPTIONS} />
        <FormField control={control} name="rateType" label="Rate type" type="select" options={RATE_TYPE_OPTIONS} />
        <FormField control={control} name="flightNumber" label="Flight number" />
        <FormField control={control} name="issueDate" label="Issue date" type="date" />
        <FormField control={control} name="manifestDate" label="Manifest date" type="date" />
        <FormField control={control} name="origin" label="Origin" />
        <FormField control={control} name="destination" label="Destination" />
        <FormField control={control} name="via" label="Via" />
        <FormField control={control} name="pieces" label="Pieces" type="number" />
        <FormField control={control} name="grossWeight" label="Gross weight" type="number" />
        <FormField control={control} name="chargeableWeight" label="Chargeable weight" type="number" />
        <FormField control={control} name="rate" label="Rate" type="amount" />
      </FormSection>
      <FormSection title="Charges">
        <ReadOnlyField label="Freight charge" value={totals.freightCharge} format="amount" description="Calculated on screen" />
        <FormField control={control} name="dueCarrier" label="Due carrier" type="amount" />
        <FormField control={control} name="dueAgent" label="Due agent" type="amount" />
        <FormField control={control} name="prepaidOrCollect" label="Prepaid or collect" type="select" options={PREPAID_OR_COLLECT_OPTIONS} />
        <FormField control={control} name="remarks" label="Remarks" type="textarea" wide />
      </FormSection>
    </TransactionForm>
  );
}
