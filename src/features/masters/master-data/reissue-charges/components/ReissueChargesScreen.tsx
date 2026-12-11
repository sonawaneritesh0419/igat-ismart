import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/reissueChargesConstants";
import { useReissueCharges } from "../hooks/useReissueCharges";
import { ReissueChargesForm } from "./ReissueChargesForm";

// Reissue charges. Buttons (wireframe): Submit, Close.
export function ReissueChargesScreen() {
  const { entry, lookups } = useReissueCharges();

  return (
    <PageContainer pageMeta={pageMeta}>
      <ReissueChargesForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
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
