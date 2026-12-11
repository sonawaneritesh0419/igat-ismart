import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount } from "@/shared/utils";
import { FORM_ID, pageMeta } from "../constants/jetstarReceiptConstants";
import { useJetstarReceipt } from "../hooks/useJetstarReceipt";
import { calculateJetstarReceipt } from "../utils/jetstarReceiptHelpers";
import { JetstarReceiptForm } from "./JetstarReceiptForm";

// Jetstar receipt. Buttons (wireframe): Submit, Cancel.
export function JetstarReceiptScreen() {
  const { entry, lookups } = useJetstarReceipt();

  return (
    <PageContainer pageMeta={pageMeta}>
      <JetstarReceiptForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
        confirmMessage={entry.pending ? `Jetstar receipt: ${formatAmount(calculateJetstarReceipt(entry.pending).total, { currency: true })}. Do you want to save?` : undefined}
      />
    </PageContainer>
  );
}
