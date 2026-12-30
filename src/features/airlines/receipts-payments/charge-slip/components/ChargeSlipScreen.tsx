import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount } from "@/shared/utils";
import { FORM_ID, pageMeta } from "../constants/chargeSlipConstants";
import { useChargeSlip } from "../hooks/useChargeSlip";
import { ChargeSlipForm } from "./ChargeSlipForm";

// Charge slip screen. Buttons (as in the old system): Submit, Cancel.
export function ChargeSlipScreen() {
  const { entry, lookups } = useChargeSlip();

  return (
    <PageContainer pageMeta={pageMeta}>
      <ChargeSlipForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
        confirmMessage={entry.pending ? `Charge slip: ${formatAmount(entry.pending.amount, { currency: true })}. Do you want to save?` : undefined}
      />
      <p className="text-xs text-destructive">Note: In case of EDC key in the batch no.</p>
    </PageContainer>
  );
}
