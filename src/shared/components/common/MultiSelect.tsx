import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { Badge } from "@/shared/components/ui/badge";
import { Button as UiButton } from "@/shared/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/shared/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/components/ui/popover";
import { MESSAGES } from "@/shared/constants";
import { cn } from "@/shared/lib/utils";
import { normalizeOptions, type FieldOptionInput } from "./fieldOptions";

type MultiSelectProps = {
  id?: string;
  value: string[];
  onChange: (value: string[]) => void;
  onBlur?: () => void;
  options: readonly FieldOptionInput[];
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  invalid?: boolean;
};

const MAX_BADGES = 3;

// Anek nivadi (Airlines access, Feature permissions, City codes): Popover + Command + Badge (doc section 8)
export function MultiSelect({
  id,
  value,
  onChange,
  onBlur,
  options,
  placeholder = "Select…",
  disabled,
  loading,
  invalid,
}: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const items = normalizeOptions(options);
  const selected = items.filter((item) => value.includes(item.value));

  const toggle = (itemValue: string) => {
    onChange(value.includes(itemValue) ? value.filter((v) => v !== itemValue) : [...value, itemValue]);
  };

  return (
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
            disabled={disabled || loading}
            aria-invalid={invalid || undefined}
            className="h-auto min-h-9 w-full justify-between border-input bg-card px-2.5 py-1 font-normal"
          />
        }
      >
        <span className="flex flex-1 flex-wrap items-center gap-1 text-left">
          {loading && <span className="text-muted-foreground">{MESSAGES.loading}</span>}
          {!loading && selected.length === 0 && <span className="text-muted-foreground">{placeholder}</span>}
          {selected.slice(0, MAX_BADGES).map((item) => (
            <Badge key={item.value} variant="secondary">
              {item.label}
            </Badge>
          ))}
          {selected.length > MAX_BADGES && <Badge variant="outline">+{selected.length - MAX_BADGES}</Badge>}
        </span>
        <ChevronsUpDown className="opacity-50" aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent className="w-(--anchor-width) min-w-60 p-0" align="start">
        <Command>
          <CommandInput placeholder="Search…" />
          <CommandList>
            <CommandEmpty>No match found.</CommandEmpty>
            <CommandGroup>
              {items.map((item) => {
                const isSelected = value.includes(item.value);
                return (
                  <CommandItem
                    key={item.value}
                    value={`${item.label} ${item.value}`}
                    disabled={item.disabled}
                    onSelect={() => toggle(item.value)}
                  >
                    <Check className={cn(isSelected ? "opacity-100" : "opacity-0")} aria-hidden="true" />
                    {item.label}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
