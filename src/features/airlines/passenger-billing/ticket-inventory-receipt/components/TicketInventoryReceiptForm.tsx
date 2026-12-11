import { useEffect } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm, ReadOnlyField, type FieldOptionInput } from "@/shared/components/common";
import { ACCEPTED_FILE_TYPES, FORM_ID, MODE_OPTIONS } from "../constants/ticketInventoryReceiptConstants";
import type { TicketInventoryReceiptFormValues } from "../types/ticketInventoryReceipt.types";
import { calculateTotal } from "../utils/ticketInventoryReceiptHelpers";

type Props = {
  form: UseFormReturn<TicketInventoryReceiptFormValues>;
  airlines: { options: FieldOptionInput[]; loading: boolean };
  stockTypes: { options: FieldOptionInput[]; loading: boolean };
  saving: boolean;
  onValidSubmit: (values: TicketInventoryReceiptFormValues) => void;
};

// Sadha form (doc section 3.7): ek card, fields 3 / 2 / 1 columns madhe
export function TicketInventoryReceiptForm({ form, airlines, stockTypes, saving, onValidSubmit }: Props) {
  const { control, setValue } = form;
  const mode = useWatch({ control, name: "mode" });
  const seriesFrom = useWatch({ control, name: "seriesFrom" });
  const seriesTo = useWatch({ control, name: "seriesTo" });
  const total = calculateTotal(seriesFrom ?? "", seriesTo ?? "");
  const automated = mode === "AUTOMATED";

  // Manual nivadla ki file kadhun taka (file fakt Automated sathi)
  useEffect(() => {
    if (!automated) setValue("file", null, { shouldValidate: false });
  }, [automated, setValue]);

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={saving}>
      <FormSection title="Receipt details">
        <FormField control={control} name="mode" label="Manual or automated" type="radio" options={MODE_OPTIONS} />
        <FormField
          control={control}
          name="stockType"
          label="Stock type"
          type="select"
          options={stockTypes.options}
          loading={stockTypes.loading}
        />
        <FormField
          control={control}
          name="file"
          label="File"
          type="file"
          accept={ACCEPTED_FILE_TYPES}
          disabled={!automated}
          placeholder={automated ? "No file chosen" : "Only for automated receipt"}
        />
        <FormField control={control} name="receiptDate" label="Receipt date" type="date" />
        <FormField control={control} name="coupon" label="Coupon" placeholder="Optional" />
        <FormField
          control={control}
          name="airlineCode"
          label="Airline"
          type="select"
          options={airlines.options}
          loading={airlines.loading}
        />
        <FormField control={control} name="prefix" label="Prefix" placeholder="098" />
        <FormField control={control} name="seriesFrom" label="Series from" type="number" />
        <FormField control={control} name="seriesTo" label="Series to" type="number" />
        <ReadOnlyField label="Total" value={total} description="Series to − Series from + 1" />
      </FormSection>
    </MasterForm>
  );
}
