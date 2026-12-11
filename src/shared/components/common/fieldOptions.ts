import type { LookupOption } from "@/shared/types";

// Dropdown options can come in two formats: { value, label } or lookup format { code, name }.
export type FieldOption = { value: string; label: string; disabled?: boolean };
export type FieldOptionInput = FieldOption | LookupOption;

export function normalizeOptions(options: readonly FieldOptionInput[] | undefined): FieldOption[] {
  return (options ?? []).map((option) =>
    "value" in option ? option : { value: option.code, label: option.name },
  );
}

// Code -> name (in Print / read-only views, show "Air India" instead of "AI"). If not found, show the code.
export function optionLabel(options: readonly FieldOptionInput[] | undefined, value: string | null | undefined): string {
  if (!value) return "";
  return normalizeOptions(options).find((option) => option.value === value)?.label ?? value;
}
