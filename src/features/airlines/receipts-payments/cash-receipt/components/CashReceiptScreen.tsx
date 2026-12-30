import { Printer } from "lucide-react";
import { Button, EntryDialogs, PermissionGate, SavedDocument, optionLabel } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import { CASH_ACCOUNT, FORM_ID, TYPE_OPTIONS, pageMeta } from "../constants/cashReceiptConstants";
import { useCashReceipt } from "../hooks/useCashReceipt";
import { CashReceiptForm } from "./CashReceiptForm";

const yesNo = (value: boolean) => (value ? "Yes" : "No");

// Cash receipt screen. Buttons (as in the old system): Submit, Cancel, Print.
export function CashReceiptScreen() {
  const { entry, lookups } = useCashReceipt();

  return (
    <PageContainer pageMeta={pageMeta}>
      <CashReceiptForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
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
        confirmMessage={entry.pending ? `Cash receipt: ${formatAmount(entry.pending.amount, { currency: true })}. Do you want to save?` : undefined}
        printTitle="Cash receipt"
        renderPrint={(saved) => (
          <SavedDocument
            title="Cash receipt"
            number={saved.response.documentNumber}
            rows={[
              ["Voucher date", formatDisplayDate(saved.values.voucherDate)],
              ["Airline", optionLabel(lookups.airlines.options, saved.values.airline)],
              ["Type", optionLabel(TYPE_OPTIONS, saved.values.type)],
              ["Particulars", saved.values.particulars],
              ["Remarks", saved.values.remarks],
              ["Debit account", optionLabel([CASH_ACCOUNT, ...lookups.accounts.options], saved.values.debitAccount)],
              ["Employee", optionLabel(lookups.employees.options, saved.values.employee)],
              ["Credit account", optionLabel(lookups.accounts.options, saved.values.creditAccount)],
              ["PAN no.", saved.values.panNumber],
              ["Form 60 received", yesNo(saved.values.form60Received)],
              ["Knock off", yesNo(saved.values.knockOff)],
              ["Inter branch knock off", yesNo(saved.values.interBranchKnockOff)],
            ]}
            amounts={[{ label: "Amount", value: saved.values.amount, emphasis: true }]}
          />
        )}
      />
    </PageContainer>
  );
}
