import { Search } from "lucide-react";
import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/paymentOfCreditNotesConstants";
import { usePaymentOfCreditNotes } from "../hooks/usePaymentOfCreditNotes";
import { PaymentOfCreditNotesForm } from "./PaymentOfCreditNotesForm";
import { PaymentOfCreditNotesTable } from "./PaymentOfCreditNotesTable";

// Payment of credit notes screen. Buttons: Get details, Submit, Cancel.
export function PaymentOfCreditNotesScreen() {
  const { entry, lookups, rows, selected, setSelected, cancel } = usePaymentOfCreditNotes();

  return (
    <PageContainer pageMeta={pageMeta}>
      <PaymentOfCreditNotesForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <PaymentOfCreditNotesTable rows={rows} loading={entry.loadingDetails} onSelectionChange={setSelected} />
      <div className="action-bar">
        <Button variant="secondary" icon={Search} label="Get details" loading={entry.loadingDetails} onClick={() => void entry.loadDetails()} />
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button
            variant="submit"
            label="Submit"
            type="submit"
            form={FORM_ID}
            loading={entry.saving}
            disabled={selected.length === 0}
            tooltip={selected.length === 0 ? "Tag at least one row" : undefined}
          />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={cancel} />
      </div>
      <EntryDialogs entry={entry} />
    </PageContainer>
  );
}
