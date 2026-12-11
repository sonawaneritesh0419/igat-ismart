import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/updationsConstants";
import { useUpdations } from "../hooks/useUpdations";
import { UpdationsForm } from "./UpdationsForm";

// Updations. Buttons (wireframe): Submit.
export function UpdationsScreen() {
  const { entry } = useUpdations();

  return (
    <PageContainer pageMeta={pageMeta}>
      <UpdationsForm form={entry.form} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.CONFIG_UPDATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
      </div>
      <EntryDialogs
        entry={entry}
      />
    </PageContainer>
  );
}
