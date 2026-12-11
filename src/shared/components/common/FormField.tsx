import { useId, useState } from "react";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";
import { Eye, EyeOff, X } from "lucide-react";
import { Button as UiButton } from "@/shared/components/ui/button";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { Textarea } from "@/shared/components/ui/textarea";
import { MESSAGES } from "@/shared/constants";
import { cn } from "@/shared/lib/utils";
import { AccountLookup } from "./AccountLookup";
import { Button } from "./Button";
import { DatePicker } from "./DatePicker";
import { normalizeOptions, type FieldOptionInput } from "./fieldOptions";
import { MultiSelect } from "./MultiSelect";

// =====================================================================
// FormField: Combines the label, input control, and error message.
// Used for every field in every form:
//
// <FormField control={form.control} name="airlineCode" label="Airline"
//  type="select" options={airlines} loading={airlinesLoading} required />
//
// Both Zod validation errors and backend field errors (form.setError) are displayed below the field.
// =====================================================================

export type FormFieldType =
  | "text"
  | "number"
  | "amount"
  | "password"
  | "date"
  | "select"
  | "textarea"
  | "checkbox"
  | "radio"
  | "multiselect"
  | "lookup"
  | "file";

// TOut = zod validate kelyavarcha type (form values pekshya vegla asu shakto)
export type FormFieldProps<T extends FieldValues, TOut extends FieldValues = T> = {
  control: Control<T, unknown, TOut>;
  name: FieldPath<T>;
  label: string;
  type?: FormFieldType;
  placeholder?: string;
  description?: string;
  options?: readonly FieldOptionInput[];
  loading?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  // Shows an asterisk (*) next to the label. Validation rules are defined in Zod.
  required?: boolean;
  // true: Makes the field take the full row width (for larger fields like Address and Remarks).
  wide?: boolean;
  maxLength?: number;
  autoComplete?: string;
  // lookup: Searches data from the server.
  onSearch?: (text: string) => void;
  valueLabel?: string;
  // date: Date limits.
  minDate?: string;
  maxDate?: string;
  // file: kontya file chalatat (backend sangel: doc section 10, question 7)
  accept?: string;
  className?: string;
};

function PasswordInput(props: React.ComponentProps<typeof Input>) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input {...props} type={show ? "text" : "password"} className={cn(props.className, "pr-10")} />
      <UiButton
        type="button"
        variant="ghost"
        size="icon-sm"
        className="absolute top-1/2 right-1 -translate-y-1/2"
        onClick={() => setShow((value) => !value)}
        aria-label={show ? "Hide password" : "Show password"}
        aria-pressed={show}
      >
        {show ? <EyeOff /> : <Eye />}
      </UiButton>
    </div>
  );
}

export function FormField<T extends FieldValues, TOut extends FieldValues = T>({
  control,
  name,
  label,
  type = "text",
  placeholder,
  description,
  options,
  loading,
  disabled,
  readOnly,
  required,
  wide,
  maxLength,
  autoComplete,
  onSearch,
  valueLabel,
  minDate,
  maxDate,
  accept,
  className,
}: FormFieldProps<T, TOut>) {
  const reactId = useId();
  const id = `${reactId}-${String(name).replace(/\W/g, "-")}`;
  const items = normalizeOptions(options);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const invalid = fieldState.invalid;
        const isDisabled = disabled || field.disabled;
        const labelNode = (
          <>
            {label}
            {required && (
              <span className="text-destructive" aria-hidden="true">
                *
              </span>
            )}
          </>
        );

        // Checkbox: Displays the label on the left in the same row.
        if (type === "checkbox") {
          return (
            <Field orientation="horizontal" data-invalid={invalid} className={cn(wide && "col-span-full", className)}>
              <Checkbox
                id={id}
                checked={!!field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                onBlur={field.onBlur}
                disabled={isDisabled || readOnly}
                aria-invalid={invalid || undefined}
              />
              <FieldLabel htmlFor={id} className="font-normal">
                {labelNode}
              </FieldLabel>
              <FieldError errors={[fieldState.error]} />
            </Field>
          );
        }

        let control: React.ReactNode;
        const textValue = (field.value ?? "") as string;

        switch (type) {
          case "textarea":
            control = (
              <Textarea
                id={id}
                {...field}
                value={textValue}
                placeholder={placeholder}
                maxLength={maxLength}
                disabled={isDisabled}
                readOnly={readOnly}
                aria-invalid={invalid || undefined}
              />
            );
            break;

          case "password":
            control = (
              <PasswordInput
                id={id}
                {...field}
                value={textValue}
                placeholder={placeholder}
                autoComplete={autoComplete ?? "new-password"}
                disabled={isDisabled}
                readOnly={readOnly}
                aria-invalid={invalid || undefined}
                className="h-9"
              />
            );
            break;

          case "date":
            control = (
              <DatePicker
                id={id}
                value={textValue}
                onChange={field.onChange}
                onBlur={field.onBlur}
                placeholder={placeholder}
                disabled={isDisabled || readOnly}
                invalid={invalid}
                clearable={!required}
                minDate={minDate}
                maxDate={maxDate}
              />
            );
            break;

          case "select":
            control = (
              <Select
                items={items}
                value={textValue || null}
                onValueChange={(value) => field.onChange(value ?? "")}
                disabled={isDisabled || readOnly || loading}
              >
                <SelectTrigger id={id} className="h-9 w-full bg-card" aria-invalid={invalid || undefined} onBlur={field.onBlur}>
                  <SelectValue placeholder={loading ? MESSAGES.loading : (placeholder ?? "Select…")} />
                </SelectTrigger>
                <SelectContent>
                  {items.map((item) => (
                    <SelectItem key={item.value} value={item.value} disabled={item.disabled}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            );
            break;

          case "radio":
            control = (
              <RadioGroup
                value={textValue || null}
                onValueChange={(value) => field.onChange(value ?? "")}
                disabled={isDisabled || readOnly}
                aria-invalid={invalid || undefined}
                aria-labelledby={`${id}-label`}
                className="flex flex-wrap gap-x-5 gap-y-2 pt-1"
              >
                {items.map((item) => (
                  <div key={item.value} className="flex items-center gap-2">
                    <RadioGroupItem id={`${id}-${item.value}`} value={item.value} disabled={item.disabled} />
                    <Label htmlFor={`${id}-${item.value}`} className="font-normal">
                      {item.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            );
            break;

          case "multiselect":
            control = (
              <MultiSelect
                id={id}
                value={Array.isArray(field.value) ? (field.value as string[]) : []}
                onChange={field.onChange}
                onBlur={field.onBlur}
                options={items}
                placeholder={placeholder}
                disabled={isDisabled || readOnly}
                loading={loading}
                invalid={invalid}
              />
            );
            break;

          case "file": {
            // Value: File kiva null. File Submit veli multipart madhe jate (doc section 10, rule 8)
            const rawValue: unknown = field.value;
            const file = rawValue instanceof File ? rawValue : null;
            control = (
              <div className="flex min-h-9 flex-wrap items-center gap-2">
                <Button
                  variant="upload"
                  label={file ? "Change file" : "Choose file"}
                  accept={accept}
                  disabled={isDisabled || readOnly}
                  onFilesSelected={(files) => {
                    field.onChange(files[0] ?? null);
                    field.onBlur();
                  }}
                />
                <span id={id} className="min-w-0 truncate text-sm text-muted-foreground" aria-live="polite">
                  {file ? file.name : (placeholder ?? "No file chosen")}
                </span>
                {file && !isDisabled && !readOnly && (
                  <UiButton
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Remove file"
                    onClick={() => field.onChange(null)}
                  >
                    <X />
                  </UiButton>
                )}
              </div>
            );
            break;
          }

          case "lookup":
            control = (
              <AccountLookup
                id={id}
                value={textValue}
                onChange={field.onChange}
                onBlur={field.onBlur}
                options={items}
                onSearch={onSearch}
                valueLabel={valueLabel}
                placeholder={placeholder}
                disabled={isDisabled || readOnly}
                loading={loading}
                invalid={invalid}
              />
            );
            break;

          default:
            // text, number, amount: The value is always stored as text.
            control = (
              <Input
                id={id}
                {...field}
                value={textValue}
                type="text"
                inputMode={type === "amount" ? "decimal" : type === "number" ? "numeric" : undefined}
                placeholder={placeholder}
                maxLength={maxLength}
                autoComplete={autoComplete}
                disabled={isDisabled}
                readOnly={readOnly}
                aria-invalid={invalid || undefined}
                className={cn("h-9 bg-card", type === "amount" && "text-right tabular-nums")}
              />
            );
        }

        return (
          <Field data-invalid={invalid} className={cn(wide && "col-span-full", className)}>
            <FieldLabel id={`${id}-label`} htmlFor={type === "radio" || type === "file" ? undefined : id}>
              {labelNode}
            </FieldLabel>
            {control}
            {description && !invalid && <FieldDescription>{description}</FieldDescription>}
            <FieldError errors={[fieldState.error]} />
          </Field>
        );
      }}
    />
  );
}
