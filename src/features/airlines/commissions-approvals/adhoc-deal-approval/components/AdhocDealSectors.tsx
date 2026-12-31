import { useFieldArray, type UseFormReturn } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { Button, FormField, FormSection } from "@/shared/components/common";
import { emptySector, MAX_SECTORS } from "../constants/adhocDealApprovalConstants";
import type { AdhocDealApprovalFormValues } from "../types/adhocDealApproval.types";

type Props = {
  form: UseFormReturn<AdhocDealApprovalFormValues>;
  disabled?: boolean;
};

const CLASS_NUMBERS = [1, 2, 3, 4, 5] as const;

// Sectors: one block per sector. Starts with one block; + adds the next (up to 20); delete removes it.
// Each block: sector from / to, class + carrier 1 to 5, from / to date, weekend charge applicable.
export function AdhocDealSectors({ form, disabled }: Props) {
  const { control } = form;
  const { fields, append, remove } = useFieldArray({ control, name: "sectors" });
  const atLimit = fields.length >= MAX_SECTORS;

  return (
    <FormSection
      title="Sectors"
      grid={false}
      actions={
        <Button
          variant="icon"
          icon={Plus}
          tooltip={atLimit ? `Maximum ${MAX_SECTORS} sectors` : "Add sector"}
          disabled={disabled || atLimit}
          onClick={() => append(emptySector(), { shouldFocus: true })}
        />
      }
    >
      <div className="flex flex-col gap-4">
        {fields.map((field, index) => (
          <div key={field.id} role="group" aria-label={`Sector ${index + 1}`} className="rounded-md border p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">Sector {index + 1}</span>
              <Button
                variant="icon"
                icon={Trash2}
                tooltip={fields.length === 1 ? "At least one sector is needed" : `Delete sector ${index + 1}`}
                disabled={disabled || fields.length === 1}
                onClick={() => remove(index)}
              />
            </div>
            <div className="form-grid">
              <FormField control={control} name={`sectors.${index}.origin`} label="Sector from" />
              <FormField control={control} name={`sectors.${index}.destination`} label="Sector to" />
              <FormField control={control} name={`sectors.${index}.weekendChargeApplicable`} label="W-end chg. applicable" type="checkbox" />
              {CLASS_NUMBERS.map((n) => (
                <div key={n} className="contents">
                  <FormField control={control} name={`sectors.${index}.class${n}`} label={`Class ${n}`} />
                  <FormField control={control} name={`sectors.${index}.carrier${n}`} label={`Carrier ${n}`} />
                </div>
              ))}
              <FormField control={control} name={`sectors.${index}.fromDate`} label="From" type="date" />
              <FormField control={control} name={`sectors.${index}.toDate`} label="To" type="date" />
            </div>
          </div>
        ))}
      </div>
    </FormSection>
  );
}
