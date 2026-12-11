import {
  Controller,
  useFieldArray,
  type ArrayPath,
  type Control,
  type FieldArray,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { Input } from "@/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/components/ui/table";
import { cn } from "@/shared/lib/utils";
import { Button } from "./Button";
import { DatePicker } from "./DatePicker";
import { normalizeOptions, type FieldOptionInput } from "./fieldOptions";

export type GridColumn = {
  // Key used for the row (for example, "sector").
  name: string;
  header: string;
  type?: "text" | "number" | "amount" | "date" | "select";
  options?: readonly FieldOptionInput[];
  placeholder?: string;
  readOnly?: boolean;
  // Width in pixels (for example, 140). If not provided, width is automatic.
  width?: number;
};

type EditableDataGridProps<T extends FieldValues> = {
  control: Control<T>;
  // Name of the line-items array in the form (for example, "lines").
  name: ArrayPath<T>;
  columns: GridColumn[];
  // A new empty row ol to add when clicking "Add row".
  emptyRow: FieldArray<T, ArrayPath<T>>;
  addRowLabel?: string;
  // Minimum number of rows. Rows cannot be deleted below this limit (default: 0).
  minRows?: number;
  readOnly?: boolean;
  disabled?: boolean;
};

// Line items entered by the user: Table-style layout + React Hook Form field array
// The form starts with 3 empty rows.
// Empty rows are not treated as validation errors.
export function EditableDataGrid<T extends FieldValues>({
  control,
  name,
  columns,
  emptyRow,
  addRowLabel = "Add row",
  minRows = 0,
  readOnly,
  disabled,
}: EditableDataGridProps<T>) {
  const { fields, append, remove } = useFieldArray({ control, name });
  const editable = !readOnly && !disabled;

  return (
    <div className="flex flex-col gap-2">
      <div className="overflow-x-auto rounded-lg border">
        <Table className="min-w-[540px]">
          <TableHeader>
            <TableRow className="bg-muted/60 hover:bg-muted/60">
              <TableHead className="w-10 text-center">#</TableHead>
              {columns.map((column) => (
                <TableHead
                  key={column.name}
                  style={column.width ? { minWidth: column.width } : undefined}
                  className={cn(column.type === "amount" && "text-right")}
                >
                  {column.header}
                </TableHead>
              ))}
              {editable && (
                <TableHead className="w-12">
                  <span className="sr-only">Row actions</span>
                </TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {fields.map((row, index) => (
              <TableRow key={row.id}>
                <TableCell className="text-center text-xs text-muted-foreground">{index + 1}</TableCell>
                {columns.map((column) => (
                  <TableCell key={column.name} className="p-1.5 align-top">
                    <Controller
                      control={control}
                      name={`${name}.${index}.${column.name}` as FieldPath<T>}
                      render={({ field, fieldState }) => {
                        const value = (field.value ?? "") as string;
                        const label = `${column.header}, row ${index + 1}`;
                        const cellReadOnly = readOnly || column.readOnly;
                        let cell: React.ReactNode;

                        if (column.type === "date") {
                          cell = (
                            <DatePicker
                              value={value}
                              onChange={field.onChange}
                              onBlur={field.onBlur}
                              disabled={disabled || cellReadOnly}
                              invalid={fieldState.invalid}
                              compact
                            />
                          );
                        } else if (column.type === "select") {
                          const items = normalizeOptions(column.options);
                          cell = (
                            <Select
                              items={items}
                              value={value || null}
                              onValueChange={(next) => field.onChange(next ?? "")}
                              disabled={disabled || cellReadOnly}
                            >
                              <SelectTrigger
                                className="h-8 w-full bg-card"
                                aria-label={label}
                                aria-invalid={fieldState.invalid || undefined}
                                onBlur={field.onBlur}
                              >
                                <SelectValue placeholder={column.placeholder ?? "Select…"} />
                              </SelectTrigger>
                              <SelectContent>
                                {items.map((item) => (
                                  <SelectItem key={item.value} value={item.value}>
                                    {item.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          );
                        } else {
                          cell = (
                            <Input
                              {...field}
                              value={value}
                              aria-label={label}
                              aria-invalid={fieldState.invalid || undefined}
                              placeholder={column.placeholder}
                              readOnly={cellReadOnly}
                              disabled={disabled}
                              inputMode={column.type === "amount" ? "decimal" : column.type === "number" ? "numeric" : undefined}
                              className={cn(
                                "h-8 bg-card",
                                column.type === "amount" && "text-right tabular-nums",
                                cellReadOnly && "bg-muted/40",
                              )}
                            />
                          );
                        }

                        return (
                          <div className="flex flex-col gap-1">
                            {cell}
                            {fieldState.error?.message && (
                              <span role="alert" className="text-xs text-destructive">
                                {fieldState.error.message}
                              </span>
                            )}
                          </div>
                        );
                      }}
                    />
                  </TableCell>
                ))}
                {editable && (
                  <TableCell className="p-1 text-center align-top">
                    <Button
                      variant="icon"
                      size="small"
                      icon={Trash2}
                      tooltip={`Remove row ${index + 1}`}
                      disabled={fields.length <= minRows}
                      onClick={() => remove(index)}
                    />
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {editable && (
        <div>
          <Button variant="text" size="small" icon={Plus} label={addRowLabel} onClick={() => append(emptyRow)} />
        </div>
      )}
    </div>
  );
}
