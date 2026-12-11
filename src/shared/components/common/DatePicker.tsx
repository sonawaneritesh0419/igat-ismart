import { useState } from "react";
import { CalendarDays, X } from "lucide-react";
import { Button as UiButton } from "@/shared/components/ui/button";
import { Calendar } from "@/shared/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/components/ui/popover";
import { cn } from "@/shared/lib/utils";
import { formatDisplayDate, parseApiDate, toApiDate } from "@/shared/utils";

type DatePickerProps = {
  id?: string;
  // "2026-12-07" (empty string = no date)
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  clearable?: boolean;
  minDate?: string;
  maxDate?: string;
  compact?: boolean;
};

// Date picker using Popover + Calendar.
// The value is always stored as text in year-month-day format.
export function DatePicker({
  id,
  value,
  onChange,
  onBlur,
  placeholder = "Select date",
  disabled,
  invalid,
  clearable = true,
  minDate,
  maxDate,
  compact,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const selected = parseApiDate(value);
  const min = parseApiDate(minDate);
  const max = parseApiDate(maxDate);

  return (
    <div className="relative">
      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) onBlur?.();
        }}
      >
        <PopoverTrigger
          render={
            <UiButton
              id={id}
              type="button"
              variant="outline"
              disabled={disabled}
              aria-invalid={invalid || undefined}
              className={cn(
                "w-full justify-start border-input bg-card px-2.5 font-normal",
                compact ? "h-8" : "h-9",
                clearable && value && "pr-8",
                !value && "text-muted-foreground",
              )}
            />
          }
        >
          <CalendarDays aria-hidden="true" />
          {value ? formatDisplayDate(value) : placeholder}
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={selected}
            defaultMonth={selected}
            captionLayout="dropdown"
            disabled={[...(min ? [{ before: min }] : []), ...(max ? [{ after: max }] : [])]}
            onSelect={(date) => {
              onChange(date ? toApiDate(date) : "");
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      {clearable && value && !disabled && (
        <button
          type="button"
          aria-label="Clear date"
          className="absolute top-1/2 right-2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground hover:text-foreground"
          onClick={() => onChange("")}
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
