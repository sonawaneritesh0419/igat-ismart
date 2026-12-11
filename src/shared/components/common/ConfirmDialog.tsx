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
  // Red button for risky actions like Delete.
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

// Asks the user to confirm before performing an important action:
// Submit (payment), Cancel (if there are changes), Approve, Generate Credit Note.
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
