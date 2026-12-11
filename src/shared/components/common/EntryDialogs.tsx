import type { ReactNode } from "react";
import type { FieldValues } from "react-hook-form";
import { MESSAGES } from "@/shared/constants";
import type { EntryForm, SavedEntry } from "@/shared/hooks";
import { ConfirmDialog } from "./ConfirmDialog";
import { DocumentPreview } from "./DocumentPreview";
import { UnsavedChangesGuard } from "./UnsavedChangesGuard";

type EntryDialogsProps<TValues extends FieldValues, TResponse> = {
  entry: EntryForm<TValues, TResponse>;
  // Save confirm cha message (paise screens)
  confirmMessage?: string;
  // Print preview cha title aani content
  printTitle?: string;
  renderPrint?: (saved: SavedEntry<TValues, TResponse>) => ReactNode;
};

// Entry screen che sagle dialogs ekatra: save confirm, discard confirm, print preview,
// aani save na karta page sodla tar vicharne (doc section 7 aani 10).
export function EntryDialogs<TValues extends FieldValues, TResponse>({
  entry,
  confirmMessage = "Do you want to save this document?",
  printTitle = "Document",
  renderPrint,
}: EntryDialogsProps<TValues, TResponse>) {
  return (
    <>
      <ConfirmDialog
        open={entry.pending !== null}
        title={MESSAGES.confirmTitle}
        message={confirmMessage}
        confirmLabel="Save"
        loading={entry.saving}
        onCancel={entry.cancelSave}
        onConfirm={() => void entry.confirmSave()}
      />
      <ConfirmDialog
        open={entry.confirmDiscard}
        title={MESSAGES.discardTitle}
        message={MESSAGES.discardMessage}
        confirmLabel="Discard"
        destructive
        onCancel={entry.keepEditing}
        onConfirm={entry.discard}
      />
      {renderPrint && entry.lastSaved && (
        <DocumentPreview open={entry.previewOpen} onOpenChange={entry.setPreviewOpen} title={printTitle}>
          {renderPrint(entry.lastSaved)}
        </DocumentPreview>
      )}
      <UnsavedChangesGuard when={entry.form.formState.isDirty && !entry.saving} />
    </>
  );
}
