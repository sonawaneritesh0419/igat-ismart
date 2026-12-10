import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import { Pencil } from "lucide-react";
import { ENDPOINTS } from "@/shared/api";
import {
  ApprovalPanel,
  Button,
  ConfirmDialog,
  DataState,
  DataTable,
  DocumentPreview,
  EditableDataGrid,
  FinancialSummary,
  FormField,
  FormSection,
  ReportDownloadButtons,
  ReportFilter,
  StatusIndicator,
  TransactionForm,
  UnsavedChangesGuard,
  type GridColumn,
} from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { ROUTE_PATHS } from "@/shared/constants";
import { useApi, useServerTable } from "@/shared/hooks";
import type { LookupOption } from "@/shared/types";
import { dateRangeRule, formatAmount, formatDisplayDate, sumAmounts, v } from "@/shared/utils";

// =====================================================================
// Phase 7 components showcase (FAKT development madhe: /dev/components).
// Sarva shared building blocks ekach page var: tapasnyasathi aani udaharan mhanun.
// Phase 8 che reference screens jhale ki hi file aani route kadhun taka.
// =====================================================================

const pageMeta = {
  title: "Components showcase",
  description: "Phase 7 – every shared building block on one page (development only)",
  breadcrumb: [{ label: "Home", to: ROUTE_PATHS.dashboard }, { label: "Components showcase" }],
};

// ---------- Form demo ----------
const lineSchema = z.object({
  sector: z.string(),
  travelClass: z.string(),
  travelDate: z.string(),
  fare: z.string().refine((value) => value === "" || /^\d+(\.\d{1,2})?$/.test(value), "Invalid amount"),
});

const formSchema = z
  .object({
    invoiceNumber: v.text("Enter the invoice number"),
    invoiceDate: v.date("Choose the invoice date"),
    validTo: v.optionalDate(),
    airlineCode: v.choice("Choose an airline"),
    agentCode: v.choice("Choose an agent"),
    invoiceType: v.choice("Choose the invoice type"),
    pan: v.pan(),
    amount: v.amount({ allowZero: false }),
    pieces: v.integer(),
    password: z.string().min(6, "At least 6 characters"),
    cities: z.array(z.string()).min(1, "Choose at least one city"),
    remarks: v.optionalText(),
    sendCopy: v.checkbox(),
    lines: z.array(lineSchema),
  })
  .superRefine(dateRangeRule("invoiceDate", "validTo", "Valid to cannot be before the invoice date"));

type FormInput = z.input<typeof formSchema>;
type FormOutput = z.output<typeof formSchema>;

const emptyLine = { sector: "", travelClass: "", travelDate: "", fare: "" };
const defaultValues: FormInput = {
  invoiceNumber: "",
  invoiceDate: "",
  validTo: "",
  airlineCode: "",
  agentCode: "",
  invoiceType: "",
  pan: "",
  amount: "",
  pieces: "",
  password: "",
  cities: [],
  remarks: "",
  sendCopy: false,
  lines: [emptyLine, emptyLine, emptyLine],
};

const lineColumns: GridColumn[] = [
  { name: "sector", header: "Sector", placeholder: "BOM-DEL", width: 120 },
  {
    name: "travelClass",
    header: "Class",
    type: "select",
    width: 130,
    options: [
      { value: "Y", label: "Economy" },
      { value: "C", label: "Business" },
      { value: "F", label: "First" },
    ],
  },
  { name: "travelDate", header: "Date", type: "date", width: 160 },
  { name: "fare", header: "Fare", type: "amount", width: 120 },
];

function FormDemo() {
  const api = useApi();
  const airlines = api.stateOf<LookupOption[]>("airlines");
  const agents = api.stateOf<LookupOption[]>("agents");
  const [pending, setPending] = useState<FormOutput | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [saving, setSaving] = useState(false);

  const { get } = api;
  useEffect(() => {
    void get("airlines", { url: ENDPOINTS.airlines });
    void get("agents", { url: ENDPOINTS.agents });
  }, [get]);

  const form = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(formSchema),
    defaultValues,
    mode: "onBlur",
  });

  const lines = useWatch({ control: form.control, name: "lines" });
  const amount = useWatch({ control: form.control, name: "amount" });
  const linesTotal = sumAmounts((lines ?? []).map((line) => line.fare));
  const net = sumAmounts([amount, linesTotal]);

  const save = async () => {
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 900)); // demo save
    setSaving(false);
    setPending(null);
    form.reset(defaultValues);
    toast.success("Saved successfully (demo).");
  };

  return (
    <>
      <TransactionForm
        form={form}
        formId="showcase-form"
        onValidSubmit={setPending}
        disabled={saving}
        lineItems={
          <FormSection title="Line items (EditableDataGrid)" grid={false}>
            <EditableDataGrid control={form.control} name="lines" columns={lineColumns} emptyRow={emptyLine} />
          </FormSection>
        }
        summary={
          <FinancialSummary
            rows={[
              { label: "Amount", value: amount },
              { label: "Line items", value: linesTotal },
              { label: "Net value", value: net, emphasis: true },
            ]}
          />
        }
      >
        <FormSection title="FormField – all types">
          <FormField control={form.control} name="invoiceNumber" label="Invoice number (text)" required />
          <FormField control={form.control} name="invoiceDate" label="Invoice date (date)" type="date" required />
          <FormField control={form.control} name="validTo" label="Valid to (optional date)" type="date" />
          <FormField
            control={form.control}
            name="airlineCode"
            label="Airline (select)"
            type="select"
            options={airlines.data ?? []}
            loading={airlines.loading}
            required
          />
          <FormField
            control={form.control}
            name="agentCode"
            label="Agent (AccountLookup, server search)"
            type="lookup"
            options={agents.data ?? []}
            loading={agents.loading}
            onSearch={(text) => void get("agents", { url: ENDPOINTS.agents, params: { search: text } })}
            required
          />
          <FormField
            control={form.control}
            name="invoiceType"
            label="Invoice type (radio)"
            type="radio"
            options={[
              { value: "SALE", label: "Sale" },
              { value: "REFUND", label: "Refund" },
            ]}
            required
          />
          <FormField control={form.control} name="pan" label="PAN (validator)" placeholder="ABCDE1234F" required />
          <FormField control={form.control} name="amount" label="Amount (amount)" type="amount" placeholder="0.00" required />
          <FormField control={form.control} name="pieces" label="Pieces (number)" type="number" required />
          <FormField control={form.control} name="password" label="Password (password)" type="password" required />
          <FormField
            control={form.control}
            name="cities"
            label="City codes (multiselect)"
            type="multiselect"
            options={["BOM", "DEL", "BLR", "MAA", "CCU", "HYD"].map((code) => ({ value: code, label: code }))}
            required
          />
          <FormField control={form.control} name="sendCopy" label="Send a copy by email (checkbox)" type="checkbox" />
          <FormField control={form.control} name="remarks" label="Remarks (textarea, optional)" type="textarea" wide />
        </FormSection>
      </TransactionForm>

      <div className="action-bar">
        <Button variant="submit" label="Submit" type="submit" form="showcase-form" loading={saving} />
        <Button
          variant="cancel"
          label="Cancel"
          onClick={() => (form.formState.isDirty ? setConfirmCancel(true) : form.reset(defaultValues))}
        />
      </div>

      <ConfirmDialog
        open={pending !== null}
        title="Submit invoice?"
        message={`Net value ${formatAmount(net, { currency: true })}. Please check before you submit.`}
        confirmLabel="Submit"
        loading={saving}
        onCancel={() => setPending(null)}
        onConfirm={() => void save()}
      />
      <ConfirmDialog
        open={confirmCancel}
        title="Discard changes?"
        message="You have unsaved changes. If you continue, they will be lost."
        confirmLabel="Discard"
        destructive
        onCancel={() => setConfirmCancel(false)}
        onConfirm={() => {
          setConfirmCancel(false);
          form.reset(defaultValues);
        }}
      />
      <UnsavedChangesGuard when={form.formState.isDirty && !saving} />
    </>
  );
}

// ---------- Report demo ----------
type DemoRow = { documentNumber: string; date: string; agent: string; amount: string; status: string };

const reportColumns: ColumnDef<DemoRow, unknown>[] = [
  { accessorKey: "documentNumber", header: "Document" },
  { accessorKey: "date", header: "Date", cell: ({ getValue }) => formatDisplayDate(getValue() as string) },
  { accessorKey: "agent", header: "Agent" },
  {
    accessorKey: "amount",
    header: "Amount",
    meta: { align: "right" },
    cell: ({ getValue }) => formatAmount(getValue() as string),
  },
  { accessorKey: "status", header: "Status", cell: ({ getValue }) => <StatusIndicator status={getValue() as string} /> },
];

const filterSchema = z
  .object({ agent: v.optionalText(), dateFrom: v.optionalDate(), dateTo: v.optionalDate(), status: v.optionalText() })
  .superRefine(dateRangeRule("dateFrom", "dateTo", "Date to cannot be before Date from"));

function ReportDemo() {
  const table = useServerTable<DemoRow>({ request: (params) => ({ url: ENDPOINTS.demoReport, params }) });
  const form = useForm<z.input<typeof filterSchema>, unknown, z.output<typeof filterSchema>>({
    resolver: zodResolver(filterSchema),
    defaultValues: { agent: "", dateFrom: "", dateTo: "", status: "" },
  });

  return (
    <>
      <ReportFilter
        title="Filters (ReportFilter) – try agent “none” for an empty result"
        onShow={form.handleSubmit((values) => table.applyFilters(values))}
        onReset={() => {
          form.reset();
          table.reset();
        }}
        loading={table.loading}
      >
        <FormField control={form.control} name="agent" label="Agent" placeholder="Part of the name" />
        <FormField control={form.control} name="dateFrom" label="Date from" type="date" />
        <FormField control={form.control} name="dateTo" label="Date to" type="date" />
        <FormField
          control={form.control}
          name="status"
          label="Status"
          type="select"
          options={["Approved", "Pending", "Rejected", "Draft"].map((s) => ({ value: s, label: s }))}
        />
      </ReportFilter>
      <DataTable columns={reportColumns} serverTable={table} caption="Demo report" enableRowSelection />
      <div className="action-bar">
        <ReportDownloadButtons
          filters={table.filters}
          sort={table.sort}
          fileName="demo-report"
          disabled={!table.hasShown}
          endpoints={{ print: ENDPOINTS.demoReportPrint, pdf: ENDPOINTS.demoReportPdf, excel: ENDPOINTS.demoReportExcel }}
        />
      </div>
    </>
  );
}

// ---------- Buttons, states, approval, preview ----------
function ButtonsDemo() {
  const [files, setFiles] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <FormSection title="Button – every variant" grid={false}>
      <div className="flex flex-col gap-3">
        <div className="action-bar">
          <Button variant="primary" label="Primary" />
          <Button variant="submit" label="Submit" type="button" />
          <Button variant="save" label="Save" loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1500); }} />
          <Button variant="next" label="Next" />
          <Button variant="secondary" label="Secondary" />
          <Button variant="cancel" label="Cancel" />
          <Button variant="previous" label="Previous" />
          <Button variant="preview" label="Preview" onClick={() => setPreviewOpen(true)} />
          <Button variant="edit" label="Edit" />
          <Button variant="delete" label="Delete" confirm={{ title: "Delete record?", message: "This cannot be undone." }} onClick={() => toast.success("Deleted (demo).")} />
          <Button variant="upload" label="Upload file" accept=".csv,.xlsx" onFilesSelected={(list) => setFiles(list.map((f) => f.name))} />
          <Button variant="icon" icon={Pencil} tooltip="Edit row" />
          <Button variant="text" label="Text" />
          <Button variant="primary" label="Disabled" disabled />
        </div>
        <div className="action-bar">
          <Button variant="primary" size="small" label="Small" />
          <Button variant="primary" size="medium" label="Medium" />
          <Button variant="primary" size="large" label="Large" />
        </div>
        {files.length > 0 && <p className="text-xs text-muted-foreground">Selected: {files.join(", ")}</p>}
      </div>
      <DocumentPreview open={previewOpen} onOpenChange={setPreviewOpen} title="Cash receipt" description="Document preview (demo)">
        <h3 className="text-lg font-bold">InterGlobe Air Transport</h3>
        <p className="text-muted-foreground">Cash receipt CR-0001 · 07 Dec 2026</p>
        <dl className="mt-4 grid grid-cols-2 gap-2">
          <dt>Received from</dt>
          <dd>Skyline Travels 1</dd>
          <dt>Amount</dt>
          <dd className="font-semibold">{formatAmount("12500", { currency: true })}</dd>
        </dl>
      </DocumentPreview>
    </FormSection>
  );
}

function StatesDemo() {
  const [mode, setMode] = useState<"loading" | "error" | "empty" | "data">("loading");
  const data = mode === "data" ? ["Row one", "Row two"] : mode === "empty" ? [] : null;
  return (
    <FormSection title="DataState, StatusIndicator" grid={false}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {(["loading", "error", "empty", "data"] as const).map((item) => (
            <Button key={item} variant={mode === item ? "primary" : "secondary"} size="small" label={item} onClick={() => setMode(item)} />
          ))}
        </div>
        <div className="rounded-lg border">
          <DataState
            data={data}
            loading={mode === "loading"}
            error={mode === "error" ? new Error("The data could not be loaded.") : null}
            onRetry={() => setMode("loading")}
            skeleton="table"
          >
            {(rows) => (
              <ul className="list-disc p-4 pl-8 text-sm">
                {rows.map((row) => (
                  <li key={row}>{row}</li>
                ))}
              </ul>
            )}
          </DataState>
        </div>
        <div className="flex flex-wrap gap-2">
          {["approved", "pending", "rejected", "draft", "legacy"].map((status) => (
            <StatusIndicator key={status} status={status} />
          ))}
        </div>
      </div>
    </FormSection>
  );
}

export default function ComponentShowcase() {
  const [status, setStatus] = useState("pending");
  return (
    <PageContainer pageMeta={pageMeta}>
      <ButtonsDemo />
      <FormDemo />
      <ReportDemo />
      <StatesDemo />
      <ApprovalPanel
        status={status}
        onApprove={() => {
          setStatus("approved");
          toast.success("Approved (demo).");
        }}
        onReject={() => {
          setStatus("rejected");
          toast.success("Rejected (demo).");
        }}
      />
    </PageContainer>
  );
}
