import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, RECEIPT_TYPE_OPTIONS } from "../constants/deliveryOrderEntryConstants";
import type { DeliveryOrderEntryFormValues, DeliveryOrderEntryLookups } from "../types/deliveryOrderEntry.types";
import { calculateDeliveryOrderEntry } from "../utils/deliveryOrderEntryHelpers";

type Props = {
  form: UseFormReturn<DeliveryOrderEntryFormValues>;
  lookups: DeliveryOrderEntryLookups;
  disabled?: boolean;
  onValidSubmit: (values: DeliveryOrderEntryFormValues) => void;
};

// Delivery order entry cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function DeliveryOrderEntryForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const totals = calculateDeliveryOrderEntry(useWatch({ control }));

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="awbNumber" label="AWB number" />
        <ReadOnlyField label="Voucher number" value="Generated on save" />
        <FormField control={control} name="date" label="Date" type="date" />
        <FormField control={control} name="manifestNumber" label="Manifest number" />
        <FormField
          control={control} name="agent" label="Agent"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="consignee" label="Consignee" />
        <FormField control={control} name="address" label="Address" type="textarea" wide />
        <FormField control={control} name="gstin" label="GSTIN" />
        <FormField control={control} name="arrivalFlight" label="Arrival flight" />
        <FormField control={control} name="arrivalDate" label="Arrival date" type="date" />
        <FormField control={control} name="notify" label="Notify" />
        <FormField control={control} name="contents" label="Contents" />
        <FormField control={control} name="description" label="Description" type="textarea" wide />
        <FormField control={control} name="pieces" label="Pieces" type="number" />
        <FormField control={control} name="weight" label="Weight" type="number" />
        <FormField control={control} name="freight" label="Freight" type="amount" />
        <FormField control={control} name="charges" label="Charges" type="amount" />
        <FormField control={control} name="gst" label="GST" type="amount" />
        <ReadOnlyField label="Grand total" value={totals.grandTotal} format="amount" description="Calculated on screen" />
        <FormField control={control} name="receiptType" label="Receipt type" type="select" options={RECEIPT_TYPE_OPTIONS} />
        <FormField control={control} name="bankDetails" label="Bank details" />
      </FormSection>
    </TransactionForm>
  );
}
