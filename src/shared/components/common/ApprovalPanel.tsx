import { useState } from "react";
import { Check, X } from "lucide-react";
import { Field, FieldError, FieldLabel } from "@/shared/components/ui/field";
import { Textarea } from "@/shared/components/ui/textarea";
import { PERMISSIONS } from "@/shared/constants";
import { Button } from "./Button";
import { FormSection } from "./FormSection";
import { PermissionGate } from "./PermissionGate";
import { StatusIndicator } from "./StatusIndicator";

type ApprovalPanelProps = {
  status: string;
  onApprove: (remarks: string) => void;
  onReject: (remarks: string) => void;
  approving?: boolean;
  rejecting?: boolean;
   // Remarks are required when rejecting (default: yes).
  remarksRequiredForReject?: boolean;
  permission?: string;
  disabled?: boolean;
};

// Approval and rejection section (Adhoc Deal Approval and other approvals).
// Both buttons ask for confirmation before proceeding.
// Buttons are hidden if the user does not have the required permission.
export function ApprovalPanel({
  status,
  onApprove,
  onReject,
  approving,
  rejecting,
  remarksRequiredForReject = true,
  permission = PERMISSIONS.TRANSACTION_APPROVE,
  disabled,
}: ApprovalPanelProps) {
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState<string | null>(null);
  const busy = approving || rejecting;

  return (
    <FormSection title="Approval" grid={false} actions={<StatusIndicator status={status} />}>
      <div className="flex flex-col gap-4">
        <Field data-invalid={!!error}>
          <FieldLabel htmlFor="approval-remarks">Remarks</FieldLabel>
          <Textarea
            id="approval-remarks"
            value={remarks}
            onChange={(event) => {
              setRemarks(event.target.value);
              if (error) setError(null);
            }}
            disabled={disabled || busy}
            aria-invalid={!!error || undefined}
            placeholder="Add a note for this decision"
          />
          {error && <FieldError>{error}</FieldError>}
        </Field>
        <PermissionGate permission={permission}>
          <div className="action-bar">
            <Button
              variant="primary"
              icon={Check}
              label="Approve"
              loading={approving}
              disabled={disabled || busy}
              confirm={{ title: "Approve?", message: "This action cannot be undone.", confirmLabel: "Approve" }}
              onClick={() => onApprove(remarks.trim())}
            />
            <Button
              variant="delete"
              icon={X}
              label="Reject"
              loading={rejecting}
              disabled={disabled || busy}
              confirm={{ title: "Reject?", message: "This action cannot be undone.", confirmLabel: "Reject" }}
              onClick={() => {
                if (remarksRequiredForReject && !remarks.trim()) {
                  setError("Enter remarks before you reject");
                  return;
                }
                onReject(remarks.trim());
              }}
            />
          </div>
        </PermissionGate>
      </div>
    </FormSection>
  );
}
