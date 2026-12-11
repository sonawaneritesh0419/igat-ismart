import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount } from "@/shared/utils";
import { FORM_ID, pageMeta } from "../constants/awbEntryConstants";
import { useAwbEntry } from "../hooks/useAwbEntry";
import { calculateAwbEntry } from "../utils/awbEntryHelpers";
import { AwbEntryForm } from "./AwbEntryForm";

// AWB entry. Buttons (wireframe): Submit, Cancel.
export function AwbEntryScreen() {
  const { entry, lookups } = useAwbEntry();

  return (
    <PageContainer pageMeta={pageMeta}>
      <AwbEntryForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
        confirmMessage={entry.pending ? `AWB entry: ${formatAmount(calculateAwbEntry(entry.pending).freightCharge, { currency: true })}. Do you want to save?` : undefined}
      />
    </PageContainer>
  );
}
