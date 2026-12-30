import { Banknote, Printer } from "lucide-react";
import { useWatch } from "react-hook-form";
import { Button, DenominationDialog, EntryDialogs, PermissionGate, SavedDocument, optionLabel } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount } from "@/shared/utils";
import { CLEARING_TYPE_OPTIONS, DEPOSIT_TYPE_OPTIONS, DOCUMENT_TYPE_OPTIONS, FORM_ID, pageMeta } from "../constants/payInSlipConstants";
import { usePayInSlip } from "../hooks/usePayInSlip";
import { PayInSlipForm } from "./PayInSlipForm";

// Pay-in slip screen. Buttons (as in the old system): Enter denominations, Submit, Cancel, Print.
export function PayInSlipScreen() {
  const { entry, lookups, denominationOpen, setDenominationOpen } = usePayInSlip();
  const depositType = useWatch({ control: entry.form.control, name: "depositType" });
  const isCash = depositType === "CASH";

  return (
    <PageContainer pageMeta={pageMeta}>
      <PayInSlipForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <Button
          variant="secondary"
          icon={Banknote}
          label="Enter denominations"
          disabled={!isCash}
          tooltip={isCash ? undefined : "Denominations are for a cash deposit"}
          onClick={() => setDenominationOpen(true)}
        />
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
        confirmMessage={entry.pending ? `Pay-in slip: ${formatAmount(entry.pending.amount, { currency: true })}. Do you want to save?` : undefined}
        printTitle="Pay-in slip"
        renderPrint={(saved) => (
          <SavedDocument
            title="Pay-in slip"
            number={saved.response.documentNumber}
            rows={[
              ["Batch no.", saved.values.batchNumber],
              ["Deposit", optionLabel(DEPOSIT_TYPE_OPTIONS, saved.values.depositType)],
              ["Document type", saved.values.depositType === "CASH" ? "" : optionLabel(DOCUMENT_TYPE_OPTIONS, saved.values.documentType)],
              ["Clearing type", saved.values.depositType === "CASH" ? "" : optionLabel(CLEARING_TYPE_OPTIONS, saved.values.clearingType)],
              ["Bank", optionLabel(lookups.banks.options, saved.values.bank)],
            ]}
            amounts={[{ label: "Amount", value: saved.values.amount, emphasis: true }]}
          />
        )}
      />
      <DenominationDialog
        open={denominationOpen}
        onOpenChange={setDenominationOpen}
        initialCounts={entry.form.getValues("denominations")}
        onApply={(total, counts) => {
          entry.form.setValue("amount", total, { shouldDirty: true });
          entry.form.setValue("denominations", counts, { shouldDirty: true });
        }}
      />
    </PageContainer>
  );
}
