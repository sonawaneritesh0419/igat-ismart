import { useFieldArray, type UseFormReturn } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { Button, FormField, FormSection } from "@/shared/components/common";
import { emptyLinkedRow, MAX_LINKED_ROWS } from "../constants/parametricSetupConstants";
import type { LinkedAccountsName, ParametricSetupFormValues } from "../types/parametricSetup.types";

type Props = {
  form: UseFormReturn<ParametricSetupFormValues>;
  name: LinkedAccountsName;
  title: string;
  disabled?: boolean;
};

// A linking list (bank accounts, credit card accounts, expense accounts): rows of description + Sun code.
// Starts with one row; + adds a row (up to 10, as on the old screen); delete removes it.
export function LinkedAccountsSection({ form, name, title, disabled }: Props) {
  const { control } = form;
  const { fields, append, remove } = useFieldArray({ control, name });
  const atLimit = fields.length >= MAX_LINKED_ROWS;

  return (
    <FormSection
      title={title}
      grid={false}
      actions={
        <Button
          variant="icon"
          icon={Plus}
          tooltip={atLimit ? `Maximum ${MAX_LINKED_ROWS} rows` : "Add row"}
          disabled={disabled || atLimit}
          onClick={() => append(emptyLinkedRow(), { shouldFocus: true })}
        />
      }
    >
      <div className="flex flex-col gap-3">
        {fields.map((field, index) => (
          <div key={field.id} className="flex flex-wrap items-end gap-2">
            <FormField control={control} name={`${name}.${index}.description`} label={`Description ${index + 1}`} className="min-w-48 flex-[2]" />
            <FormField control={control} name={`${name}.${index}.sunCode`} label="Sun code" className="min-w-32 flex-1" />
            <Button
              variant="icon"
              icon={Trash2}
              tooltip={fields.length === 1 ? "At least one row is needed" : `Delete row ${index + 1}`}
              disabled={disabled || fields.length === 1}
              onClick={() => remove(index)}
            />
          </div>
        ))}
      </div>
    </FormSection>
  );
}
