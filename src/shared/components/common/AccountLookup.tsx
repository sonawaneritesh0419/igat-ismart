import { useEffect, useState } from "react";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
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
import { useDebounce } from "@/shared/hooks/useDebounce";
import { cn } from "@/shared/lib/utils";
import { normalizeOptions, type FieldOptionInput } from "./fieldOptions";

type AccountLookupProps = {
  id?: string;
  // Selected code is sent to the backend, not the label.
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  options: readonly FieldOptionInput[];
  // Server search: Runs 400 ms after the user stops typing. If not provided, searches within the existing options. 
  onSearch?: (text: string) => void;
  // Label of the initially selected code (used when it is not available in the options).
  valueLabel?: string;
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  invalid?: boolean;
};

// Search and select an account: Debtor, Debit / Credit Account, Agent, or Airline.

export function AccountLookup({
  id,
  value,
  onChange,
  onBlur,
  options,
  onSearch,
  valueLabel,
  placeholder = "Search and select…",
  disabled,
  loading,
  invalid,
}: AccountLookupProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [pickedLabel, setPickedLabel] = useState<string | undefined>(valueLabel);
  const debounced = useDebounce(search, 400);
  const items = normalizeOptions(options);

  useEffect(() => {
    if (onSearch && open) onSearch(debounced.trim());
    // onSearch comes from the screen; run this only when the search text changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced, open]);

  const current = items.find((item) => item.value === value);
  const shown = value ? (current?.label ?? pickedLabel ?? value) : "";

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) {
          setSearch("");
          onBlur?.();
        }
      }}
    >
      <PopoverTrigger
        render={
          <UiButton
            id={id}
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            disabled={disabled}
            aria-invalid={invalid || undefined}
            className={cn(
              "h-9 w-full justify-between border-input bg-card px-2.5 font-normal",
              !shown && "text-muted-foreground",
            )}
          />
        }
      >
        <span className="truncate">{shown || placeholder}</span>
        <ChevronsUpDown className="opacity-50" aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent className="w-(--anchor-width) min-w-64 p-0" align="start">
        <Command shouldFilter={!onSearch}>
          <CommandInput placeholder="Type to search…" value={search} onValueChange={setSearch} />
          <CommandList>
            {loading ? (
              <div className="flex items-center justify-center gap-2 py-6 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                {MESSAGES.loading}
              </div>
            ) : (
              <CommandEmpty>No match found.</CommandEmpty>
            )}
            {!loading && (
              <CommandGroup>
                {items.map((item) => (
                  <CommandItem
                    key={item.value}
                    value={`${item.label} ${item.value}`}
                    disabled={item.disabled}
                    onSelect={() => {
                      onChange(item.value);
                      setPickedLabel(item.label);
                      setOpen(false);
                      setSearch("");
                    }}
                  >
                    <Check className={cn(item.value === value ? "opacity-100" : "opacity-0")} aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{item.value}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
