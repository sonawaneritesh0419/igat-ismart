import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, CURRENCY_OPTIONS, RECEIPT_TYPE_OPTIONS } from "../constants/hertzInvoiceConstants";
import type { HertzInvoiceFormValues, HertzInvoiceLookups } from "../types/hertzInvoice.types";
import { calculateHertzInvoice } from "../utils/hertzInvoiceHelpers";

type Props = {
  form: UseFormReturn<HertzInvoiceFormValues>;
  lookups: HertzInvoiceLookups;
  disabled?: boolean;
  onValidSubmit: (values: HertzInvoiceFormValues) => void;
};

// Hertz invoice cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function HertzInvoiceForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const totals = calculateHertzInvoice(useWatch({ control }));

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Receipt details">
        <FormField control={control} name="receiptType" label="Receipt type" type="select" options={RECEIPT_TYPE_OPTIONS} />
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher number" value="Generated on save" />
        <FormField
          control={control} name="receivedFrom" label="Received from"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="office" label="Office" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
        <FormField control={control} name="currency" label="Currency" type="select" options={CURRENCY_OPTIONS} />
        <FormField control={control} name="reservationNumber" label="Reservation number" />
        <FormField control={control} name="pickupDate" label="Pickup date" type="date" />
        <FormField control={control} name="returnDate" label="Return date" type="date" />
        <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
        <FormField
          control={control} name="debitAccount" label="Debit account"
          type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField
          control={control} name="creditAccount" label="Credit account"
          type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="particulars" label="Particulars" type="textarea" wide />
        <FormField control={control} name="remarks" label="Remarks" type="textarea" wide />
      </FormSection>
      <FormSection title="Amounts">
        <FormField control={control} name="amountInr" label="Amount INR" type="amount" />
        <FormField control={control} name="foreignCurrencyAmount" label="Foreign currency amount" type="amount" />
        <FormField control={control} name="roe" label="ROE" type="amount" />
        <FormField control={control} name="commission" label="Commission" type="amount" />
        <FormField control={control} name="gst" label="GST" type="amount" />
        <FormField control={control} name="tds" label="TDS" type="amount" />
        <ReadOnlyField label="Net amount" value={totals.netAmount} format="amount" description="Calculated on screen" />
        <FormField
          control={control} name="payer" label="Payer"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
      </FormSection>
    </TransactionForm>
  );
}
