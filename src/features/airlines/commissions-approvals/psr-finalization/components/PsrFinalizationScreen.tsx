import { Button, EntryDialogs, PermissionGate, StatusIndicator } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/psrFinalizationConstants";
import { usePsrFinalization } from "../hooks/usePsrFinalization";
import { PsrFinalizationForm } from "./PsrFinalizationForm";

// PSR finalization screen. Buttons: Submit, Cancel.
export function PsrFinalizationScreen() {
  const { entry, lookups } = usePsrFinalization();

  return (
    <PageContainer pageMeta={pageMeta} actions={<StatusIndicator status="legacy" />}>
      <PsrFinalizationForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button
            variant="submit"
            label="Submit"
            type="submit"
            form={FORM_ID}
            loading={entry.saving}
          />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs entry={entry} />
    </PageContainer>
  );
}
