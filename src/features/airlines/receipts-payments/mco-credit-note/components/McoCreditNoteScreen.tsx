import { Printer } from "lucide-react";
import { Button, EntryDialogs, PermissionGate, SavedDocument, optionLabel } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import { FORM_ID, MCO_TYPE_OPTIONS, pageMeta } from "../constants/mcoCreditNoteConstants";
import { useMcoCreditNote } from "../hooks/useMcoCreditNote";
import { calculateMcoCreditNote } from "../utils/mcoCreditNoteHelpers";
import { McoCreditNoteForm } from "./McoCreditNoteForm";

// MCO credit note. Buttons (wireframe): Submit, Cancel, Print.
export function McoCreditNoteScreen() {
  const { entry, lookups } = useMcoCreditNote();

  return (
    <PageContainer pageMeta={pageMeta}>
      <McoCreditNoteForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
        <PermissionGate permission={PERMISSIONS.TRANSACTION_PRINT}>
          <Button
            variant="secondary"
            icon={Printer}
            label="Print"
            disabled={!entry.lastSaved}
            tooltip={entry.lastSaved ? "Print the last saved document" : "Save a document first"}
            onClick={() => entry.setPreviewOpen(true)}
          />
        </PermissionGate>
      </div>
      <EntryDialogs
        entry={entry}
        confirmMessage={entry.pending ? `MCO credit note: ${formatAmount(calculateMcoCreditNote(entry.pending).netCredit, { currency: true })}. Do you want to save?` : undefined}
        printTitle="MCO credit note"
        renderPrint={(saved) => (
          <SavedDocument
            title="MCO credit note"
            number={saved.response.documentNumber}
            rows={[
              ["Date", formatDisplayDate(saved.values.date)],
              ["MCO type", optionLabel(MCO_TYPE_OPTIONS, saved.values.mcoType)],
              ["MCO number", saved.values.mcoNumber],
              ["Debtor", optionLabel(lookups.agents.options, saved.values.debtor)],
              ["Passenger name", saved.values.passengerName],
              ["Ticket number", saved.values.ticketNumber],
              ["Remarks", saved.values.remarks],
            ]}
            amounts={[
              { label: "MCO fare", value: saved.values.mcoFare },
              { label: "MCO tax", value: saved.values.mcoTax },
              { label: "Handling", value: saved.values.handling },
              { label: "Net credit", value: calculateMcoCreditNote(saved.values).netCredit, emphasis: true },
              { label: "Commission", value: saved.values.commission },
            ]}
          />
        )}
      />
    </PageContainer>
  );
}
