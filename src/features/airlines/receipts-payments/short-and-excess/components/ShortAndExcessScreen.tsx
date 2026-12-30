import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount } from "@/shared/utils";
import { FORM_ID, pageMeta } from "../constants/shortAndExcessConstants";
import { useShortAndExcess } from "../hooks/useShortAndExcess";
import { ShortAndExcessForm } from "./ShortAndExcessForm";

// Short and excess screen. Buttons (as in the old system): Submit, Cancel.
export function ShortAndExcessScreen() {
  const { entry, lookups } = useShortAndExcess();

  return (
    <PageContainer pageMeta={pageMeta}>
      <ShortAndExcessForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
        confirmMessage={entry.pending ? `Short and excess: ${formatAmount(entry.pending.amount, { currency: true })}. Do you want to save?` : undefined}
      />
    </PageContainer>
  );
}
