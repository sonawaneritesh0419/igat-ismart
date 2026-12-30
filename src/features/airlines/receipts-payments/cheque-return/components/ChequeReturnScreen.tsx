import { Search } from "lucide-react";
import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount } from "@/shared/utils";
import { FORM_ID, pageMeta } from "../constants/chequeReturnConstants";
import { useChequeReturn } from "../hooks/useChequeReturn";
import { ChequeReturnForm } from "./ChequeReturnForm";

// Cheque return screen. Buttons (as in the old system): Get details, Submit, Cancel.
export function ChequeReturnScreen() {
  const { entry, lookups } = useChequeReturn();

  return (
    <PageContainer pageMeta={pageMeta}>
      <ChequeReturnForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <Button variant="secondary" icon={Search} label="Get details" loading={entry.loadingDetails} onClick={() => void entry.loadDetails()} />
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
        confirmMessage={entry.pending ? `Cheque return: ${formatAmount(entry.pending.amount, { currency: true })}. Do you want to save?` : undefined}
      />
    </PageContainer>
  );
}
