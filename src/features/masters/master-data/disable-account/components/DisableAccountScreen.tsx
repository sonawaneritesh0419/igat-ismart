import { Search } from "lucide-react";
import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/disableAccountConstants";
import { useDisableAccount } from "../hooks/useDisableAccount";
import { DisableAccountForm } from "./DisableAccountForm";

// Disable account screen. Buttons (as in the old system): Get details, Submit, Cancel.
export function DisableAccountScreen() {
  const { entry, detailsLoaded, lookups } = useDisableAccount();

  return (
    <PageContainer pageMeta={pageMeta}>
      <DisableAccountForm
        form={entry.form}
        lookups={lookups}
        detailsLoaded={detailsLoaded}
        disabled={entry.saving}
        onValidSubmit={entry.requestSave}
      />
      <div className="action-bar">
        <Button variant="secondary" icon={Search} label="Get details" loading={entry.loadingDetails} onClick={() => void entry.loadDetails()} />
        <PermissionGate permission={PERMISSIONS.MASTER_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs entry={entry} />
    </PageContainer>
  );
}
