import type { FieldValues } from "react-hook-form";
import { FormShell, type FormShellProps } from "./FormShell";

// Master screens (Debtor creation, Airline creation, Zone entry...) cha layout (doc section 8):
// FormSection cards ekakhali ek. Action bar screen swataha form chya khali theva.
export function MasterForm<TInput extends FieldValues, TOutput = TInput>(props: FormShellProps<TInput, TOutput>) {
  return <FormShell {...props} />;
}
