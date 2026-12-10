import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/components/ui/alert-dialog";
import { Button as UiButton } from "@/shared/components/ui/button";
import { Loader2 } from "lucide-react";
import { MESSAGES } from "@/shared/constants";

export type ConfirmDialogProps = {
  open: boolean;
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  // Delete sarkhya dhokyachya kamasathi lal button
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

// Dhokyachya kamapurvi "ho ki nahi" vicharto (doc section 7 aani 8):
// Submit (paise), Cancel (badal asel tar), Approve, Generate credit note.
export function ConfirmDialog({
  open,
  title = MESSAGES.confirmTitle,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive,
  loading,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={(next) => !next && !loading && onCancel()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{message}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <UiButton
            variant="outline"
            className="border-primary bg-card text-primary hover:bg-primary/5 hover:text-primary"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel}
          </UiButton>
          <UiButton
            className={destructive ? "bg-destructive text-primary-foreground hover:bg-destructive/90" : undefined}
            onClick={onConfirm}
            disabled={loading}
            aria-busy={loading || undefined}
          >
            {loading && <Loader2 className="animate-spin" aria-hidden="true" />}
            {confirmLabel}
          </UiButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
