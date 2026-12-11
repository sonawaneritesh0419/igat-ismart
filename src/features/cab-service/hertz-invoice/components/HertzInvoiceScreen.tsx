import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount } from "@/shared/utils";
import { FORM_ID, pageMeta } from "../constants/hertzInvoiceConstants";
import { useHertzInvoice } from "../hooks/useHertzInvoice";
import { calculateHertzInvoice } from "../utils/hertzInvoiceHelpers";
import { HertzInvoiceForm } from "./HertzInvoiceForm";

// Hertz invoice. Buttons (wireframe): Submit, Cancel.
export function HertzInvoiceScreen() {
  const { entry, lookups } = useHertzInvoice();

  return (
    <PageContainer pageMeta={pageMeta}>
      <HertzInvoiceForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
        confirmMessage={entry.pending ? `Hertz invoice: ${formatAmount(calculateHertzInvoice(entry.pending).netAmount, { currency: true })}. Do you want to save?` : undefined}
      />
    </PageContainer>
  );
}
