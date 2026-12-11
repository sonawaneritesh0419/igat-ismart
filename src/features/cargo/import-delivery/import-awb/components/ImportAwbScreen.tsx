import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/importAwbConstants";
import { useImportAwb } from "../hooks/useImportAwb";
import { ImportAwbForm } from "./ImportAwbForm";

// Import AWB. Buttons (wireframe): Next, Cancel.
export function ImportAwbScreen() {
  const { entry, lookups } = useImportAwb();

  return (
    <PageContainer pageMeta={pageMeta}>
      <ImportAwbForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="next" label="Next" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
      />
    </PageContainer>
  );
}
