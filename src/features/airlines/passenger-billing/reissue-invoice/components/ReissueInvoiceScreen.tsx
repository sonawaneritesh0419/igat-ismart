import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/reissueInvoiceConstants";
import { useReissueInvoice } from "../hooks/useReissueInvoice";
import { ReissueInvoiceForm } from "./ReissueInvoiceForm";

// Reissue invoice. Buttons (wireframe): Submit, Cancel.
export function ReissueInvoiceScreen() {
  const { entry, lookups } = useReissueInvoice();

  return (
    <PageContainer pageMeta={pageMeta}>
      <ReissueInvoiceForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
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
