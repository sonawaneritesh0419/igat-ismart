import { Printer } from "lucide-react";
import { Button, EntryDialogs, PermissionGate, SavedDocument, optionLabel } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import { FORM_ID, pageMeta } from "../constants/jetstarRefundConstants";
import { useJetstarRefund } from "../hooks/useJetstarRefund";
import { calculateJetstarRefund } from "../utils/jetstarRefundHelpers";
import { JetstarRefundForm } from "./JetstarRefundForm";

// Jetstar refund. Buttons (wireframe): Submit, Cancel, Print.
export function JetstarRefundScreen() {
  const { entry, lookups } = useJetstarRefund();

  return (
    <PageContainer pageMeta={pageMeta}>
      <JetstarRefundForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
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
        confirmMessage={entry.pending ? `Jetstar refund: ${formatAmount(calculateJetstarRefund(entry.pending).total, { currency: true })}. Do you want to save?` : undefined}
        printTitle="Jetstar refund"
        renderPrint={(saved) => (
          <SavedDocument
            title="Jetstar refund"
            number={saved.response.documentNumber}
            rows={[
              ["Invoice number", saved.values.invoiceNumber],
              ["Voucher date", formatDisplayDate(saved.values.voucherDate)],
              ["Received from", optionLabel(lookups.agents.options, saved.values.receivedFrom)],
              ["PNR", saved.values.pnr],
              ["Sector", saved.values.sector],
              ["Particulars", saved.values.particulars],
              ["Remarks", saved.values.remarks],
            ]}
            amounts={[
              { label: "Exchange rate", value: saved.values.exchangeRate },
              { label: "Fare", value: saved.values.fare },
              { label: "Tax", value: saved.values.tax },
              { label: "Cancellation charges", value: saved.values.cancellationCharges },
              { label: "Service charges", value: saved.values.serviceCharges },
              { label: "GST", value: saved.values.gst },
              { label: "Total", value: calculateJetstarRefund(saved.values).total, emphasis: true },
            ]}
          />
        )}
      />
    </PageContainer>
  );
}
