import { Printer } from "lucide-react";
import { Button, EntryDialogs, PermissionGate, SavedDocument, optionLabel } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import { CASH_ACCOUNT, FORM_ID, IMPREST_CONTROL_ACCOUNT, TYPE_OPTIONS, pageMeta } from "../constants/cashPaymentConstants";
import { useCashPayment } from "../hooks/useCashPayment";
import { CashPaymentForm } from "./CashPaymentForm";

// Cash payment screen. Buttons (as in the old system): Submit, Cancel, Print.
export function CashPaymentScreen() {
  const { entry, lookups } = useCashPayment();

  return (
    <PageContainer pageMeta={pageMeta}>
      <CashPaymentForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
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
        confirmMessage={entry.pending ? `Cash payment: ${formatAmount(entry.pending.amount, { currency: true })}. Do you want to save?` : undefined}
        printTitle="Cash payment"
        renderPrint={(saved) => (
          <SavedDocument
            title="Cash payment"
            number={saved.response.documentNumber}
            rows={[
              ["Voucher date", formatDisplayDate(saved.values.voucherDate)],
              ["Type", optionLabel(TYPE_OPTIONS, saved.values.type)],
              ["Particulars", saved.values.particulars],
              ["Remarks", saved.values.remarks],
              ["Debit account", optionLabel([IMPREST_CONTROL_ACCOUNT, ...lookups.accounts.options], saved.values.debitAccount)],
              ["Employee", optionLabel(lookups.employees.options, saved.values.employee)],
              ["Credit account", optionLabel([CASH_ACCOUNT, ...lookups.accounts.options], saved.values.creditAccount)],
            ]}
            amounts={[{ label: "Amount", value: saved.values.amount, emphasis: true }]}
          />
        )}
      />
    </PageContainer>
  );
}
