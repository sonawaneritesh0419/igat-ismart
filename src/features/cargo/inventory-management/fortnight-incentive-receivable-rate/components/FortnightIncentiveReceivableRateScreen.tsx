import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/fortnightIncentiveReceivableRateConstants";
import { useFortnightIncentiveReceivableRate } from "../hooks/useFortnightIncentiveReceivableRate";
import { FortnightIncentiveReceivableRateForm } from "./FortnightIncentiveReceivableRateForm";

// Fortnight incentive receivable rate. Buttons (wireframe): Submit, Cancel.
export function FortnightIncentiveReceivableRateScreen() {
  const { entry, lookups } = useFortnightIncentiveReceivableRate();

  return (
    <PageContainer pageMeta={pageMeta}>
      <FortnightIncentiveReceivableRateForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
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
