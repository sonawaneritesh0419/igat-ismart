import type { LookupOption } from "@/shared/types";

// Dropdown options can come in two formats: { value, label } or lookup format { code, name }.

export type FieldOption = { value: string; label: string; disabled?: boolean };
export type FieldOptionInput = FieldOption | LookupOption;

export function normalizeOptions(options: readonly FieldOptionInput[] | undefined): FieldOption[] {
  return (options ?? []).map((option) =>
    "value" in option ? option : { value: option.code, label: option.name },
  );
}
