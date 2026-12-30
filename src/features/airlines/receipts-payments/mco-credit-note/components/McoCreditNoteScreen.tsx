import { Printer } from "lucide-react";
import { Button, EntryDialogs, PermissionGate, SavedDocument, optionLabel } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import { calculateMcoCreditNote } from "../utils/mcoCreditNoteHelpers";
import { FORM_ID, MCO_TYPE_OPTIONS, pageMeta } from "../constants/mcoCreditNoteConstants";
import { useMcoCreditNote } from "../hooks/useMcoCreditNote";
import { McoCreditNoteForm } from "./McoCreditNoteForm";

// MCO credit note screen. Buttons (as in the old system): Submit, Cancel, Print.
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
              ["Type of MCO", optionLabel(MCO_TYPE_OPTIONS, saved.values.mcoType)],
              ["MCO no.", saved.values.mcoNumber],
              ["Ctrl. no.", saved.values.ctrlNumber],
              ["Debtor", optionLabel(lookups.agents.options, saved.values.debtor)],
              ["Passenger", [saved.values.title, saved.values.firstName, saved.values.middleName, saved.values.surname].filter(Boolean).join(" ")],
              ["Ticket no.", saved.values.ticketNumber],
              ["NCFA", saved.values.ncfa],
              ["MCO fare", saved.values.mcoFare],
              ["MCO tax", saved.values.mcoTax],
              ["Handling", saved.values.handling],
              ["IATA commission", saved.values.iataCommission],
              ["PSR remarks", saved.values.psrRemarks],
            ]}
            amounts={[{ label: "Net credit", value: calculateMcoCreditNote(saved.values).netCredit, emphasis: true }]}
          />
        )}
      />
    </PageContainer>
  );
}
