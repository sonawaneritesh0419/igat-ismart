import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/parametricSetupConstants";
import { useParametricSetup } from "../hooks/useParametricSetup";
import { ParametricSetupForm } from "./ParametricSetupForm";

// Parametric setup. Buttons (wireframe): Submit.
export function ParametricSetupScreen() {
  const { entry, lookups } = useParametricSetup();

  return (
    <PageContainer pageMeta={pageMeta}>
      <ParametricSetupForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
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
