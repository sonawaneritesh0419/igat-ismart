import { useId, useState } from "react";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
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
import { DatePicker } from "./DatePicker";
import { normalizeOptions, type FieldOptionInput } from "./fieldOptions";
import { MultiSelect } from "./MultiSelect";

// =====================================================================
// FormField: label, control aani error message ekatra (doc section 8).
// Pratyek form madhil pratyek field hach vaparto:
//   <FormField control={form.control} name="airlineCode" label="Airline"
//              type="select" options={airlines} loading={airlinesLoading} required />
// Zod che errors aani backend che field errors (form.setError) doghehi field khali yetat.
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
  | "lookup";

export type FormFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  type?: FormFieldType;
  placeholder?: string;
  description?: string;
  options?: readonly FieldOptionInput[];
  loading?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  // Label javal * dakhavto (niyam Zod madhe asto)
  required?: boolean;
  // true: purna olit (Address, Remarks sarkhe motha text)
  wide?: boolean;
  maxLength?: number;
  autoComplete?: string;
  // lookup: server search
  onSearch?: (text: string) => void;
  valueLabel?: string;
  // date: maryada
  minDate?: string;
  maxDate?: string;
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

export function FormField<T extends FieldValues>({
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
  className,
}: FormFieldProps<T>) {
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

        // Checkbox: label ujvikade, ek olit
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
            // text, number, amount: value nehmi text (doc section 10, rule 4)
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
            <FieldLabel id={`${id}-label`} htmlFor={type === "radio" ? undefined : id}>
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
