import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/debtorCreationConstants";
import { useDebtorCreation } from "../hooks/useDebtorCreation";
import { DebtorCreationForm } from "./DebtorCreationForm";

// Debtor creation. Buttons (wireframe): Submit, Cancel.
export function DebtorCreationScreen() {
  const { entry, lookups } = useDebtorCreation();

  return (
    <PageContainer pageMeta={pageMeta}>
      <DebtorCreationForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.MASTER_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
      />
    </PageContainer>
  );
}
