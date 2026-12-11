import type { SaleInvoiceFormValues } from "../types/saleInvoice.types";
import { useWatch } from "react-hook-form";
import {
  FinancialSummary,
  FormField,
  FormSection,
  ReadOnlyField,
  TransactionForm,
  type FieldOptionInput,
} from "@/shared/components/common";
import { FORM_ID, INVOICE_TYPE_OPTIONS } from "../constants/saleInvoiceDefaults";
import type { SaleInvoiceFormApi } from "../hooks/useSaleInvoiceForm";
import { calculateSaleInvoiceTotals } from "../utils/saleInvoiceCalculations";
import { buildSummaryRows } from "../utils/saleInvoiceFormatters";
import { FareBreakup } from "./FareBreakup";
import { PassengerDetails, type DebtorLookup } from "./PassengerDetails";
import { TaxDetails } from "./TaxDetails";

type Props = {
  form: SaleInvoiceFormApi;
  debtors: DebtorLookup;
  costCentres: { options: FieldOptionInput[]; loading: boolean };
  disabled?: boolean;
  onValidSubmit: (values: SaleInvoiceFormValues) => void;
};

// Paise cha form (doc section 8, TransactionForm): sections -> totals
export function SaleInvoiceForm({ form, debtors, costCentres, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const values = useWatch({ control });
  const totals = calculateSaleInvoiceTotals(values);

  return (
    <TransactionForm
      form={form}
      formId={FORM_ID}
      onValidSubmit={onValidSubmit}
      disabled={disabled}
      summary={<FinancialSummary title="Invoice value" rows={buildSummaryRows(values, totals)} className="w-full laptop:w-96" />}
    >
      <FormSection title="Invoice details">
        <ReadOnlyField label="Invoice number" value="Generated on save" />
        <FormField control={control} name="invoiceDate" label="Date" type="date" />
        <FormField
          control={control}
          name="invoiceType"
          label="Invoice type"
          type="select"
          options={INVOICE_TYPE_OPTIONS}
        />
        <FormField
          control={control}
          name="costCentre"
          label="Cost centre"
          type="select"
          options={costCentres.options}
          loading={costCentres.loading}
        />
      </FormSection>
      <PassengerDetails control={control} debtors={debtors} />
      <FareBreakup control={control} />
      <TaxDetails control={control} />
    </TransactionForm>
  );
}
