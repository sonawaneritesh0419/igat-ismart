import { Search } from "lucide-react";
import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/orCommissionConstants";
import { useOrCommission } from "../hooks/useOrCommission";
import { OrCommissionForm } from "./OrCommissionForm";
import { OrCommissionTable } from "./OrCommissionTable";

// OR commission screen. Buttons: Get details, Submit, Cancel.
export function OrCommissionScreen() {
  const { entry, lookups, rows, cancel } = useOrCommission();

  return (
    <PageContainer pageMeta={pageMeta}>
      <OrCommissionForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <OrCommissionTable rows={rows} loading={entry.loadingDetails} />
      <div className="action-bar">
        <Button variant="secondary" icon={Search} label="Get details" loading={entry.loadingDetails} onClick={() => void entry.loadDetails()} />
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button
            variant="submit"
            label="Submit"
            type="submit"
            form={FORM_ID}
            loading={entry.saving}
          />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={cancel} />
      </div>
      <EntryDialogs entry={entry} />
    </PageContainer>
  );
}
