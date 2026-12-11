import type { FieldValues } from "react-hook-form";
import { FormShell, type FormShellProps } from "./FormShell";


// Layout for master screens (Debtor creation, Airline creation, Zone entry, etc.):
// FormSection cards are stacked vertically. Place the action bar below the form on the screen.
export function MasterForm<TInput extends FieldValues, TOutput = TInput>(props: FormShellProps<TInput, TOutput>) {
  return <FormShell {...props} />;
}
