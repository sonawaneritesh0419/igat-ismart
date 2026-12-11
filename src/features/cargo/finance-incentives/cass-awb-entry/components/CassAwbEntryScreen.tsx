import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount } from "@/shared/utils";
import { FORM_ID, pageMeta } from "../constants/cassAwbEntryConstants";
import { useCassAwbEntry } from "../hooks/useCassAwbEntry";
import { calculateCassAwbEntry } from "../utils/cassAwbEntryHelpers";
import { CassAwbEntryForm } from "./CassAwbEntryForm";

// CASS AWB entry. Buttons (wireframe): Submit, Cancel.
export function CassAwbEntryScreen() {
  const { entry, lookups } = useCassAwbEntry();

  return (
    <PageContainer pageMeta={pageMeta}>
      <CassAwbEntryForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
        confirmMessage={entry.pending ? `CASS AWB entry: ${formatAmount(calculateCassAwbEntry(entry.pending).freightCharge, { currency: true })}. Do you want to save?` : undefined}
      />
    </PageContainer>
  );
}
