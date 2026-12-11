import { Printer } from "lucide-react";
import { Button, EntryDialogs, PermissionGate, SavedDocument, optionLabel } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import { FORM_ID, PAYMENT_TYPE_OPTIONS, TRANSACTION_TYPE_OPTIONS, pageMeta } from "../constants/bankReceiptConstants";
import { useBankReceipt } from "../hooks/useBankReceipt";
import { BankReceiptForm } from "./BankReceiptForm";

// Bank receipt. Buttons (wireframe): Submit, Cancel, Print.
export function BankReceiptScreen() {
  const { entry, lookups } = useBankReceipt();

  return (
    <PageContainer pageMeta={pageMeta}>
      <BankReceiptForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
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
        confirmMessage={entry.pending ? `Bank receipt: ${formatAmount(entry.pending.amount, { currency: true })}. Do you want to save?` : undefined}
        printTitle="Bank receipt"
        renderPrint={(saved) => (
          <SavedDocument
            title="Bank receipt"
            number={saved.response.documentNumber}
            rows={[
              ["Voucher date", formatDisplayDate(saved.values.voucherDate)],
              ["Airline", optionLabel(lookups.airlines.options, saved.values.airline)],
              ["Transaction type", optionLabel(TRANSACTION_TYPE_OPTIONS, saved.values.transactionType)],
              ["Particulars", saved.values.particulars],
              ["Remarks", saved.values.remarks],
              ["Payment type", optionLabel(PAYMENT_TYPE_OPTIONS, saved.values.paymentType)],
              ["Cheque or UTR number", saved.values.chequeOrUtrNumber],
              ["Date", formatDisplayDate(saved.values.date)],
              ["Bank", optionLabel(lookups.banks.options, saved.values.bank)],
              ["Debit account", optionLabel(lookups.accounts.options, saved.values.debitAccount)],
              ["Credit account", optionLabel(lookups.accounts.options, saved.values.creditAccount)],
            ]}
            amounts={[
              { label: "Amount", value: saved.values.amount, emphasis: true },
              { label: "Tax amount", value: saved.values.taxAmount },
            ]}
          />
        )}
      />
    </PageContainer>
  );
}
