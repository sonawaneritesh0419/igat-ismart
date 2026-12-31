import { Search } from "lucide-react";
import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/gsaCalculationConstants";
import { useGsaCalculation } from "../hooks/useGsaCalculation";
import { GsaCalculationForm } from "./GsaCalculationForm";
import { GsaCalculationTable } from "./GsaCalculationTable";

// GSA calculation screen. Buttons: Get details, Submit, Cancel.
export function GsaCalculationScreen() {
  const { entry, lookups, rows, cancel } = useGsaCalculation();

  return (
    <PageContainer pageMeta={pageMeta}>
      <GsaCalculationForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <GsaCalculationTable rows={rows} loading={entry.loadingDetails} />
      <div className="action-bar">
        <Button variant="secondary" icon={Search} label="Get details" loading={entry.loadingDetails} onClick={() => void entry.loadDetails()} />
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button
            variant="submit"
            label="Submit"
            type="submit"
            form={FORM_ID}
            loading={entry.saving}
          />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={cancel} />
      </div>
      <EntryDialogs entry={entry} />
    </PageContainer>
  );
}
