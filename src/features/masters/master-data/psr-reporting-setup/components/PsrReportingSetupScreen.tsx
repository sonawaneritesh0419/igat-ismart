import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/psrReportingSetupConstants";
import { usePsrReportingSetup } from "../hooks/usePsrReportingSetup";
import { PsrReportingSetupForm } from "./PsrReportingSetupForm";

// PSR reporting setup. Buttons (wireframe): Submit, Close.
export function PsrReportingSetupScreen() {
  const { entry } = usePsrReportingSetup();

  return (
    <PageContainer pageMeta={pageMeta}>
      <PsrReportingSetupForm form={entry.form} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.MASTER_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Close" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
      />
    </PageContainer>
  );
}
