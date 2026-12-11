import { Search } from "lucide-react";
import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/paymentOfAgentCreditNotesConstants";
import { usePaymentOfAgentCreditNotes } from "../hooks/usePaymentOfAgentCreditNotes";
import { PaymentOfAgentCreditNotesForm } from "./PaymentOfAgentCreditNotesForm";
import { PaymentOfAgentCreditNotesTable } from "./PaymentOfAgentCreditNotesTable";

// Payment of agent credit notes. Buttons (wireframe): Get details, Submit.
export function PaymentOfAgentCreditNotesScreen() {
  const { entry, rows, selected, setSelected } = usePaymentOfAgentCreditNotes();

  return (
    <PageContainer pageMeta={pageMeta}>
      <PaymentOfAgentCreditNotesForm form={entry.form} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <PaymentOfAgentCreditNotesTable rows={rows} loading={entry.loadingDetails} onSelectionChange={setSelected} />
      <div className="action-bar">
        <Button variant="secondary" icon={Search} label="Get details" loading={entry.loadingDetails} onClick={() => void entry.loadDetails()} />
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} disabled={selected.length === 0} />
        </PermissionGate>
      </div>
      <EntryDialogs
        entry={entry}
      />
    </PageContainer>
  );
}
