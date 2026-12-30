import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount } from "@/shared/utils";
import { FORM_ID, pageMeta } from "../constants/journalVoucherConstants";
import { useJournalVoucher } from "../hooks/useJournalVoucher";
import { JournalVoucherForm } from "./JournalVoucherForm";

// Journal voucher screen. Buttons (as in the old system): Submit, Cancel.
export function JournalVoucherScreen() {
  const { entry, lookups } = useJournalVoucher();

  return (
    <PageContainer pageMeta={pageMeta}>
      <JournalVoucherForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
        confirmMessage={entry.pending ? `Journal voucher: ${formatAmount(entry.pending.amount, { currency: true })}. Do you want to save?` : undefined}
      />
    </PageContainer>
  );
}
