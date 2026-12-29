import { useFieldArray, type UseFormReturn } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { Button, FormField, FormSection } from "@/shared/components/common";
import { emptyCityCode, MAX_CITY_CODES } from "../constants/zoneEntryConstants";
import type { ZoneEntryFormValues } from "../types/zoneEntry.types";

type Props = {
  form: UseFormReturn<ZoneEntryFormValues>;
  disabled?: boolean;
};

// "Define city code in above zone": dynamic list of city code boxes.
// - Starts with one row (1.)
// - The + button on the right of the title adds the next row (2., 3., ... up to 15)
// - The delete button removes that row; numbers are re-counted. The last row cannot be removed.
export function CityCodeList({ form, disabled }: Props) {
  const { control } = form;
  const { fields, append, remove } = useFieldArray({ control, name: "cityCodes" });
  const atLimit = fields.length >= MAX_CITY_CODES;

  // Add an empty row and put the cursor in it
  const addRow = () => append(emptyCityCode(), { shouldFocus: true });

  return (
    <FormSection
      title="Define city code in above zone"
      actions={
        <Button
          variant="icon"
          icon={Plus}
          tooltip={atLimit ? `Maximum ${MAX_CITY_CODES} city codes` : "Add city code"}
          disabled={disabled || atLimit}
          onClick={addRow}
        />
      }
    >
      {fields.map((field, index) => (
        <div key={field.id} className="flex items-end gap-2">
          <FormField control={control} name={`cityCodes.${index}.code`} label={`${index + 1}.`} className="min-w-0 flex-1" />
          <Button
            variant="icon"
            icon={Trash2}
            tooltip={fields.length === 1 ? "At least one city code row is needed" : `Delete city code ${index + 1}`}
            disabled={disabled || fields.length === 1}
            onClick={() => remove(index)}
          />
        </div>
      ))}
    </FormSection>
  );
}
