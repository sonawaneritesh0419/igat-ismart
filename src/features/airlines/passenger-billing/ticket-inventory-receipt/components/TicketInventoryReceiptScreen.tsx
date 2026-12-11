import { useState } from "react";
import {
  Button,
  ConfirmDialog,
  PermissionGate,
  StatusIndicator,
  UnsavedChangesGuard,
} from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { MESSAGES, PERMISSIONS } from "@/shared/constants";
import { defaultValues, FORM_ID, pageMeta } from "../constants/ticketInventoryReceiptConstants";
import { useTicketInventoryReceipt } from "../hooks/useTicketInventoryReceipt";
import { TicketInventoryReceiptForm } from "./TicketInventoryReceiptForm";
import { TicketInventoryReceiptTable } from "./TicketInventoryReceiptTable";

// Ticket inventory receipt (legacy) – sadha form cha reference screen (doc section 17, step 8).
// Buttons: Submit, Cancel (section 7). Paise nahi, mhanun Submit la confirm nahi.
export function TicketInventoryReceiptScreen() {
  const { form, airlines, stockTypes, saving, save, received } = useTicketInventoryReceipt();
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const isDirty = form.formState.isDirty;

  return (
    <PageContainer pageMeta={pageMeta} actions={<StatusIndicator status="legacy" />}>
      <TicketInventoryReceiptForm
        form={form}
        airlines={airlines}
        stockTypes={stockTypes}
        saving={saving}
        onValidSubmit={(values) => void save(values)}
      />

      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={saving} />
        </PermissionGate>
        <Button
          variant="cancel"
          label="Cancel"
          disabled={saving}
          onClick={() => (isDirty ? setConfirmDiscard(true) : form.reset(defaultValues))}
        />
      </div>

      <TicketInventoryReceiptTable rows={received} />

      <ConfirmDialog
        open={confirmDiscard}
        title={MESSAGES.discardTitle}
        message={MESSAGES.discardMessage}
        confirmLabel="Discard"
        destructive
        onCancel={() => setConfirmDiscard(false)}
        onConfirm={() => {
          setConfirmDiscard(false);
          form.reset(defaultValues);
        }}
      />
      <UnsavedChangesGuard when={isDirty && !saving} />
    </PageContainer>
  );
}
