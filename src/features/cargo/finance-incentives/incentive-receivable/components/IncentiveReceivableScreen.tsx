import { FilePlus2, Search } from "lucide-react";
import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/incentiveReceivableConstants";
import { useIncentiveReceivable } from "../hooks/useIncentiveReceivable";
import { IncentiveReceivableForm } from "./IncentiveReceivableForm";
import { IncentiveReceivableTable } from "./IncentiveReceivableTable";

// Incentive receivable. Buttons (wireframe): Get details, Generate credit note, Submit, Cancel.
export function IncentiveReceivableScreen() {
  const { entry, lookups, rows, generateCreditNotes, generating } = useIncentiveReceivable();

  return (
    <PageContainer pageMeta={pageMeta}>
      <IncentiveReceivableForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <IncentiveReceivableTable rows={rows} loading={entry.loadingDetails} />
      <div className="action-bar">
        <Button variant="secondary" icon={Search} label="Get details" loading={entry.loadingDetails} onClick={() => void entry.loadDetails()} />
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="secondary" icon={FilePlus2} label="Generate credit note" loading={generating} disabled={rows.length === 0} onClick={() => void generateCreditNotes()} />
        </PermissionGate>
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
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
