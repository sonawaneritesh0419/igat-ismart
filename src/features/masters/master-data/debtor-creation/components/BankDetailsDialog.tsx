import { useForm } from "react-hook-form";
import { Check, X } from "lucide-react";
import { Button, FormField } from "@/shared/components/common";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import type { BankDetailsValues } from "../types/debtorCreation.types";

type Props = {
  // Current bank details from the debtor form
  initialValues: BankDetailsValues;
  onClose: () => void;
  // Copy the entered bank details into the debtor form
  onApply: (values: BankDetailsValues) => void;
};

// "Bank details" dialog of the old system: Bank name, Bank branch, Bank sorting code, Bank A/C no.
// It has its own small form, so closing it without Submit leaves the debtor form unchanged.
// The parent mounts it only while it is open, so it always starts from the current values.
export function BankDetailsDialog({ initialValues, onClose, onApply }: Props) {
  const form = useForm<BankDetailsValues>({ defaultValues: initialValues });
  const { control } = form;

  // Apply the values and close the dialog
  const submit = form.handleSubmit((values) => {
    onApply(values);
    onClose();
  });

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Bank details</DialogTitle>
          <DialogDescription>These details are saved with the debtor when you submit the debtor form.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <FormField control={control} name="bankName" label="Bank name" />
          <FormField control={control} name="bankBranch" label="Bank branch" />
          <FormField control={control} name="bankSortingCode" label="Bank sorting code" />
          <FormField control={control} name="bankAccountNo" label="Bank A/C no." />
        </div>
        <DialogFooter>
          <Button variant="secondary" icon={X} label="Close" onClick={onClose} />
          <Button variant="primary" icon={Check} label="Submit" onClick={() => void submit()} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
