import { Printer } from "lucide-react";
import {
  Button,
  ConfirmDialog,
  DocumentPreview,
  FinancialSummary,
  PermissionGate,
  UnsavedChangesGuard,
} from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { MESSAGES, PERMISSIONS } from "@/shared/constants";
import { formatAmount, formatDisplayDate } from "@/shared/utils";
import { FORM_ID, pageMeta } from "../constants/saleInvoiceDefaults";
import { useSaleInvoice } from "../hooks/useSaleInvoice";
import type { SavedSaleInvoice } from "../types/saleInvoice.types";
import { calculateSaleInvoiceTotals } from "../utils/saleInvoiceCalculations";
import { buildSummaryRows, formatClassification, formatInvoiceType } from "../utils/saleInvoiceFormatters";
import { SaleInvoiceFilters } from "./SaleInvoiceFilters";
import { SaleInvoiceForm } from "./SaleInvoiceForm";
import { SaleInvoiceTable } from "./SaleInvoiceTable";
import { TicketDetails } from "./TicketDetails";

// Sale invoice (doc section 17, step 8): paise cha reference screen.
// Buttons (wireframe): Submit, Cancel, Print, Ticket details.
export function SaleInvoiceScreen() {
  const { form, debtors, debtorName, costCentres, list, actions, lastSaved } = useSaleInvoice();
  const isDirty = form.formState.isDirty;
  const pendingNet = actions.pending ? calculateSaleInvoiceTotals(actions.pending).netValue : "0";

  return (
    <PageContainer pageMeta={pageMeta}>
      <SaleInvoiceForm
        form={form}
        debtors={debtors}
        costCentres={costCentres}
        disabled={actions.saving}
        onValidSubmit={actions.requestSave}
      />

      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={actions.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={actions.saving} onClick={actions.cancel} />
        <PermissionGate permission={PERMISSIONS.TRANSACTION_PRINT}>
          <Button
            variant="secondary"
            icon={Printer}
            label="Print"
            disabled={!lastSaved}
            tooltip={lastSaved ? `Print ${lastSaved.invoiceNumber}` : "Save an invoice first"}
            onClick={() => actions.setPreviewOpen(true)}
          />
        </PermissionGate>
        <TicketDetails onOpen={actions.openTicketDetails} disabled={actions.saving} />
      </div>

      <SaleInvoiceFilters
        form={list.filterForm}
        onShow={list.applyFilters}
        onReset={list.resetFilters}
        loading={list.table.loading}
      />
      <SaleInvoiceTable table={list.table} />

      <ConfirmDialog
        open={actions.pending !== null}
        title="Save this sale invoice?"
        message={`Net value ${formatAmount(pendingNet, { currency: true })} will be billed to ${debtorName ?? "the selected debtor"}.`}
        confirmLabel="Save invoice"
        loading={actions.saving}
        onCancel={actions.cancelSave}
        onConfirm={() => void actions.confirmSave()}
      />
      <ConfirmDialog
        open={actions.confirmDiscard}
        title={MESSAGES.discardTitle}
        message={MESSAGES.discardMessage}
        confirmLabel="Discard"
        destructive
        onCancel={actions.keepEditing}
        onConfirm={actions.discard}
      />
      {lastSaved && (
        <DocumentPreview
          open={actions.previewOpen}
          onOpenChange={actions.setPreviewOpen}
          title={`Sale invoice ${lastSaved.invoiceNumber}`}
        >
          <InvoiceDocument invoice={lastSaved} />
        </DocumentPreview>
      )}
      <UnsavedChangesGuard when={isDirty && !actions.saving && !actions.leaving} />
    </PageContainer>
  );
}

// Print sathi invoice cha mandani (fakt dakhavto; hisheb backend cha)
function InvoiceDocument({ invoice }: { invoice: SavedSaleInvoice }) {
  const { values } = invoice;
  const rows: [string, string][] = [
    ["Invoice number", invoice.invoiceNumber],
    ["Date", formatDisplayDate(invoice.invoiceDate)],
    ["Invoice type", formatInvoiceType(values.invoiceType)],
    ["Debtor", `${invoice.debtorName} (${invoice.debtorCode})`],
    ["Classification", formatClassification(values.debtorClassification)],
    ["Cost centre", invoice.costCentreName ?? values.costCentre],
    ["Booked by", values.bookedBy || "—"],
    ["Remarks", values.remarks || "—"],
    ["Status", invoice.status],
  ];
  return (
    <div className="space-y-4 text-sm">
      <h2 className="text-lg font-semibold">Sale invoice</h2>
      <dl className="grid grid-cols-[10rem_1fr] gap-x-4 gap-y-1">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-muted-foreground">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <FinancialSummary
        title="Invoice value"
        rows={buildSummaryRows(values, { total: invoice.total, netValue: invoice.netValue })}
      />
    </div>
  );
}
