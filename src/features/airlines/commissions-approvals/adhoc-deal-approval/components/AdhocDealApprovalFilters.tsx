import type { UseFormReturn } from "react-hook-form";
import { FormField, ReportFilter } from "@/shared/components/common";
import type { AdhocDealApprovalFilters, AdhocDealApprovalLookups } from "../types/adhocDealApproval.types";

type Props = {
  form: UseFormReturn<AdhocDealApprovalFilters>;
  lookups: AdhocDealApprovalLookups;
  onShow: () => void;
  onReset: () => void;
  loading: boolean;
};

// Filters (Proposed Show button: The wireframe only has Approve and Cancel buttons).
export function AdhocDealApprovalFilters({ form, lookups, onShow, onReset, loading }: Props) {
  const { control } = form;
  return (
    <ReportFilter onShow={onShow} onReset={onReset} loading={loading}>
      <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
      <FormField
        control={control} name="agent" label="Agent"
        type="lookup"
        options={lookups.agents.options}
        loading={lookups.agents.loading}
        onSearch={lookups.agents.onSearch}
      />
      <FormField control={control} name="validityFrom" label="Validity from" type="date" />
      <FormField control={control} name="validityTo" label="Validity to" type="date" />
    </ReportFilter>
  );
}
