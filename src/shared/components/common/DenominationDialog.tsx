import { useState } from "react";
import { Check, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/shared/components/ui/table";
import { formatAmount, multiplyAmount, sumAmounts } from "@/shared/utils";
import { Button } from "./Button";

// Notes aani coins (Proposed: backend / finance team list confirm karel)
export const DENOMINATIONS = ["500", "200", "100", "50", "20", "10", "5", "2", "1"] as const;
export type DenominationCounts = Record<string, string>;

type DenominationDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialCounts?: DenominationCounts;
  // Total aani pratyek note chi sankhya parat deto
  onApply: (total: string, counts: DenominationCounts) => void;
};

// Pay-in slip: "Enter denomination" (wireframe). Note x sankhya = rakkam; total paise madhe.
export function DenominationDialog({ open, onOpenChange, initialCounts, onApply }: DenominationDialogProps) {
  const [counts, setCounts] = useState<DenominationCounts>(initialCounts ?? {});
  const lineTotal = (note: string) => multiplyAmount(note, counts[note] || "0");
  const total = sumAmounts(DENOMINATIONS.map(lineTotal));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Enter denomination</DialogTitle>
          <DialogDescription>Type the number of notes and coins for each value.</DialogDescription>
        </DialogHeader>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Note / coin</TableHead>
              <TableHead className="w-28">Count</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {DENOMINATIONS.map((note) => (
              <TableRow key={note}>
                <TableCell>₹{note}</TableCell>
                <TableCell>
                  <Input
                    inputMode="numeric"
                    aria-label={`Count of ₹${note}`}
                    value={counts[note] ?? ""}
                    onChange={(event) => setCounts((old) => ({ ...old, [note]: event.target.value.replace(/\D/g, "") }))}
                  />
                </TableCell>
                <TableCell className="text-right tabular-nums">{formatAmount(lineTotal(note))}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={2} className="font-semibold">
                Total
              </TableCell>
              <TableCell className="text-right font-semibold tabular-nums">{formatAmount(total, { currency: true })}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
        <DialogFooter>
          <Button variant="secondary" icon={X} label="Close" onClick={() => onOpenChange(false)} />
          <Button
            variant="primary"
            icon={Check}
            label="Use total"
            onClick={() => {
              onApply(total, counts);
              onOpenChange(false);
            }}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
