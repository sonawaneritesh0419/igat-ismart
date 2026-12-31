import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/parametricSetupConstants";
import { useParametricSetup } from "../hooks/useParametricSetup";
import { ParametricSetupForm } from "./ParametricSetupForm";

// Parametric setup screen. Button: Submit (saves every ticked part at once).
export function ParametricSetupScreen() {
  const { entry } = useParametricSetup();

  return (
    <PageContainer pageMeta={pageMeta}>
      <ParametricSetupForm form={entry.form} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.CONFIG_UPDATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs entry={entry} />
    </PageContainer>
  );
}
