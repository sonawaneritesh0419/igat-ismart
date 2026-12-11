import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { formatAmount } from "@/shared/utils";
import { FORM_ID, pageMeta } from "../constants/ticketDetailsConstants";
import { useTicketDetails } from "../hooks/useTicketDetails";
import { calculateTicketDetails } from "../utils/ticketDetailsHelpers";
import { TicketDetailsForm } from "./TicketDetailsForm";

// Ticket details. Buttons (wireframe): Submit, Cancel.
export function TicketDetailsScreen() {
  const { entry, lookups } = useTicketDetails();

  return (
    <PageContainer pageMeta={pageMeta}>
      <TicketDetailsForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
        confirmMessage={entry.pending ? `Ticket details: ${formatAmount(calculateTicketDetails(entry.pending).netValue, { currency: true })}. Do you want to save?` : undefined}
      />
    </PageContainer>
  );
}
