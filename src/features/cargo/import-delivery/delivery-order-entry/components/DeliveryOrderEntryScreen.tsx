import { Printer, Search } from "lucide-react";
import { Button, EntryDialogs, PermissionGate, SavedDocument, optionLabel } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import { FORM_ID, RECEIPT_TYPE_OPTIONS, pageMeta } from "../constants/deliveryOrderEntryConstants";
import { useDeliveryOrderEntry } from "../hooks/useDeliveryOrderEntry";
import { calculateDeliveryOrderEntry } from "../utils/deliveryOrderEntryHelpers";
import { DeliveryOrderEntryForm } from "./DeliveryOrderEntryForm";

// Delivery order entry. Buttons (wireframe): Submit, Cancel, Print. Proposed: Get details.
export function DeliveryOrderEntryScreen() {
  const { entry, lookups } = useDeliveryOrderEntry();

  return (
    <PageContainer pageMeta={pageMeta}>
      <DeliveryOrderEntryForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <Button variant="secondary" icon={Search} label="Get details" loading={entry.loadingDetails} onClick={() => void entry.loadDetails()} />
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
        confirmMessage={entry.pending ? `Delivery order entry: ${formatAmount(calculateDeliveryOrderEntry(entry.pending).grandTotal, { currency: true })}. Do you want to save?` : undefined}
        printTitle="Delivery order entry"
        renderPrint={(saved) => (
          <SavedDocument
            title="Delivery order entry"
            number={saved.response.documentNumber}
            rows={[
              ["AWB number", saved.values.awbNumber],
              ["Date", formatDisplayDate(saved.values.date)],
              ["Manifest number", saved.values.manifestNumber],
              ["Agent", optionLabel(lookups.agents.options, saved.values.agent)],
              ["Airline", optionLabel(lookups.airlines.options, saved.values.airline)],
              ["Consignee", saved.values.consignee],
              ["Address", saved.values.address],
              ["GSTIN", saved.values.gstin],
              ["Arrival flight", saved.values.arrivalFlight],
              ["Arrival date", formatDisplayDate(saved.values.arrivalDate)],
              ["Notify", saved.values.notify],
              ["Contents", saved.values.contents],
              ["Description", saved.values.description],
              ["Pieces", saved.values.pieces],
              ["Weight", saved.values.weight],
              ["Receipt type", optionLabel(RECEIPT_TYPE_OPTIONS, saved.values.receiptType)],
              ["Bank details", saved.values.bankDetails],
            ]}
            amounts={[
              { label: "Freight", value: saved.values.freight },
              { label: "Charges", value: saved.values.charges },
              { label: "GST", value: saved.values.gst },
              { label: "Grand total", value: calculateDeliveryOrderEntry(saved.values).grandTotal, emphasis: true },
            ]}
          />
        )}
      />
    </PageContainer>
  );
}
