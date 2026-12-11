import { Printer } from "lucide-react";
import { Button, EntryDialogs, PermissionGate, SavedDocument, optionLabel } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import { FORM_ID, RECEIPT_TYPE_OPTIONS, TYPE_OPTIONS, pageMeta } from "../constants/cargoChargesCorrectionAdviceConstants";
import { useCargoChargesCorrectionAdvice } from "../hooks/useCargoChargesCorrectionAdvice";
import { calculateCargoChargesCorrectionAdvice } from "../utils/cargoChargesCorrectionAdviceHelpers";
import { CargoChargesCorrectionAdviceForm } from "./CargoChargesCorrectionAdviceForm";

// Cargo charges correction advice. Buttons (wireframe): Submit, Cancel, Print.
export function CargoChargesCorrectionAdviceScreen() {
  const { entry, lookups } = useCargoChargesCorrectionAdvice();

  return (
    <PageContainer pageMeta={pageMeta}>
      <CargoChargesCorrectionAdviceForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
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
        confirmMessage={entry.pending ? `Cargo charges correction advice: ${formatAmount(calculateCargoChargesCorrectionAdvice(entry.pending).totalAmount, { currency: true })}. Do you want to save?` : undefined}
        printTitle="Cargo charges correction advice"
        renderPrint={(saved) => (
          <SavedDocument
            title="Cargo charges correction advice"
            number={saved.response.documentNumber}
            rows={[
              ["Date", formatDisplayDate(saved.values.date)],
              ["Type", optionLabel(TYPE_OPTIONS, saved.values.type)],
              ["Particulars", saved.values.particulars],
              ["AWB number", saved.values.awbNumber],
              ["Debit account", optionLabel(lookups.accounts.options, saved.values.debitAccount)],
              ["Credit account", optionLabel(lookups.accounts.options, saved.values.creditAccount)],
              ["Receipt type", optionLabel(RECEIPT_TYPE_OPTIONS, saved.values.receiptType)],
            ]}
            amounts={[
              { label: "Amount", value: saved.values.amount, emphasis: true },
              { label: "CGST", value: saved.values.cgst },
              { label: "SGST", value: saved.values.sgst },
              { label: "IGST", value: saved.values.igst },
              { label: "Total amount", value: calculateCargoChargesCorrectionAdvice(saved.values).totalAmount, emphasis: true },
            ]}
          />
        )}
      />
    </PageContainer>
  );
}
