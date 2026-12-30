import { Search } from "lucide-react";
import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/chargeSlipStatementConstants";
import { useChargeSlipStatement } from "../hooks/useChargeSlipStatement";
import { ChargeSlipStatementForm } from "./ChargeSlipStatementForm";
import { ChargeSlipStatementTable } from "./ChargeSlipStatementTable";

// Charge collection statement screen. Buttons (as in the old system): Get details, Submit, Cancel.
export function ChargeSlipStatementScreen() {
  const { entry, cancel, lookups, rows, selected, setSelected } = useChargeSlipStatement();

  return (
    <PageContainer pageMeta={pageMeta}>
      <ChargeSlipStatementForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <ChargeSlipStatementTable rows={rows} loading={entry.loadingDetails} onSelectionChange={setSelected} />
      <div className="action-bar">
        <Button variant="secondary" icon={Search} label="Get details" loading={entry.loadingDetails} onClick={() => void entry.loadDetails()} />
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button
            variant="submit"
            label="Submit"
            type="submit"
            form={FORM_ID}
            loading={entry.saving}
            disabled={selected.length === 0}
            tooltip={selected.length === 0 ? "Tag at least one charge slip" : undefined}
          />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={cancel} />
      </div>
      <EntryDialogs entry={entry} />
    </PageContainer>
  );
}
