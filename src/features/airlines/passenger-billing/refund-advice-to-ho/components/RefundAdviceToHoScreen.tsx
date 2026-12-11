import { Search } from "lucide-react";
import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/refundAdviceToHoConstants";
import { useRefundAdviceToHo } from "../hooks/useRefundAdviceToHo";
import { RefundAdviceToHoForm } from "./RefundAdviceToHoForm";
import { RefundAdviceToHoTable } from "./RefundAdviceToHoTable";

// Refund advice to HO. Buttons (wireframe): Get details, Submit, Cancel.
export function RefundAdviceToHoScreen() {
  const { entry, rows, selected, setSelected } = useRefundAdviceToHo();

  return (
    <PageContainer pageMeta={pageMeta}>
      <RefundAdviceToHoForm form={entry.form} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <RefundAdviceToHoTable rows={rows} loading={entry.loadingDetails} onSelectionChange={setSelected} />
      <div className="action-bar">
        <Button variant="secondary" icon={Search} label="Get details" loading={entry.loadingDetails} onClick={() => void entry.loadDetails()} />
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} disabled={selected.length === 0} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
      />
    </PageContainer>
  );
}
