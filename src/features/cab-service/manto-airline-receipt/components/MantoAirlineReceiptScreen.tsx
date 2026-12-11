import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount } from "@/shared/utils";
import { FORM_ID, pageMeta } from "../constants/mantoAirlineReceiptConstants";
import { useMantoAirlineReceipt } from "../hooks/useMantoAirlineReceipt";
import { calculateMantoAirlineReceipt } from "../utils/mantoAirlineReceiptHelpers";
import { MantoAirlineReceiptForm } from "./MantoAirlineReceiptForm";

// Manto airline receipt. Buttons (wireframe): Submit, Cancel.
export function MantoAirlineReceiptScreen() {
  const { entry, lookups } = useMantoAirlineReceipt();

  return (
    <PageContainer pageMeta={pageMeta}>
      <MantoAirlineReceiptForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
        confirmMessage={entry.pending ? `Manto airline receipt: ${formatAmount(calculateMantoAirlineReceipt(entry.pending).total, { currency: true })}. Do you want to save?` : undefined}
      />
    </PageContainer>
  );
}
