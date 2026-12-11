import { Search } from "lucide-react";
import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/incentivePayableConstants";
import { useIncentivePayable } from "../hooks/useIncentivePayable";
import { IncentivePayableForm } from "./IncentivePayableForm";
import { IncentivePayableTable } from "./IncentivePayableTable";

// Incentive payable. Buttons (wireframe): Get details, Submit.
export function IncentivePayableScreen() {
  const { entry, lookups, rows } = useIncentivePayable();

  return (
    <PageContainer pageMeta={pageMeta}>
      <IncentivePayableForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <IncentivePayableTable rows={rows} loading={entry.loadingDetails} />
      <div className="action-bar">
        <Button variant="secondary" icon={Search} label="Get details" loading={entry.loadingDetails} onClick={() => void entry.loadDetails()} />
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
      </div>
      <EntryDialogs
        entry={entry}
      />
    </PageContainer>
  );
}
