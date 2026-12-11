import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/manifestEntryConstants";
import { useManifestEntry } from "../hooks/useManifestEntry";
import { ManifestEntryForm } from "./ManifestEntryForm";

// Manifest entry. Buttons (wireframe): Submit.
export function ManifestEntryScreen() {
  const { entry } = useManifestEntry();

  return (
    <PageContainer pageMeta={pageMeta}>
      <ManifestEntryForm form={entry.form} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
      </div>
      <EntryDialogs
        entry={entry}
      />
    </PageContainer>
  );
}
