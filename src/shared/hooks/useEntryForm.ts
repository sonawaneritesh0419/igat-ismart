import { useState } from "react";
import { useForm, type DefaultValues, type FieldValues, type Path, type PathValue, type UseFormReturn } from "react-hook-form";
import { toast } from "sonner";
import { MESSAGES } from "@/shared/constants";
import type { ApiRequest } from "@/shared/types";
import { applyFieldErrors } from "@/shared/utils";
import { useApi } from "./useApi";

// =====================================================================
// useEntryForm: Common functionality for entry screens (masters, receipts, payments, notes):
// Form, Submit (confirm first if required), Cancel (ask before discarding changes),
// Get details, and the last saved document (for printing).
// VALIDATION: Disabled ; the `resolver` option will be added here later.
//   const entry = useEntryForm({ defaultValues, saveRequest: (v) => cashReceiptApi.save(toRequest(v)), confirmBeforeSave: true });
// =====================================================================

export type SavedEntry<TValues, TResponse> = { values: TValues; response: TResponse };

type EntryFormOptions<TValues extends FieldValues, TResponse> = {
  defaultValues: TValues;
  saveRequest: (values: TValues) => ApiRequest;
 // Financial screens: Show "Are you sure?" before saving.
  confirmBeforeSave?: boolean;
  // Document name to display in the toast (for example, "Cash receipt").
  documentLabel?: string;
  // How to handle the form after saving (default: reset with defaultValues).
  afterSave?: (context: { form: UseFormReturn<TValues>; response: TResponse; values: TValues }) => void;
  // "Get details" button: Fetches data from the server and fills the form / grid.
  detailsRequest?: (values: TValues) => ApiRequest;
  onDetails?: (data: unknown, form: UseFormReturn<TValues>) => void;
};

export type EntryForm<TValues extends FieldValues, TResponse> = {
  form: UseFormReturn<TValues>;
  saving: boolean;
  confirmBeforeSave: boolean;
  pending: TValues | null;
  requestSave: (values: TValues) => void;
  confirmSave: () => Promise<void>;
  cancelSave: () => void;
  cancel: () => void;
  confirmDiscard: boolean;
  discard: () => void;
  keepEditing: () => void;
  lastSaved: SavedEntry<TValues, TResponse> | null;
  previewOpen: boolean;
  setPreviewOpen: (open: boolean) => void;
  loadDetails: () => Promise<void>;
  loadingDetails: boolean;
};

function documentNumberOf(response: unknown): string | undefined {
  const value = (response as { documentNumber?: unknown } | null)?.documentNumber;
  return typeof value === "string" ? value : undefined;
}

export function useEntryForm<TValues extends FieldValues, TResponse = unknown>({
  defaultValues,
  saveRequest,
  confirmBeforeSave = false,
  documentLabel,
  afterSave,
  detailsRequest,
  onDetails,
}: EntryFormOptions<TValues, TResponse>): EntryForm<TValues, TResponse> {
  const api = useApi();
  const form = useForm<TValues>({ defaultValues: defaultValues as DefaultValues<TValues> });
  const [pending, setPending] = useState<TValues | null>(null);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [lastSaved, setLastSaved] = useState<SavedEntry<TValues, TResponse> | null>(null);
  // React Hook Form tracks isDirty only when it is read during rendering (proxy subscription).
  const { isDirty } = form.formState;

  const save = async (values: TValues) => {
    const result = await api.post<TResponse>("save", saveRequest(values));
    setPending(null);
    if (result.ok === false) {
      // Show backend field errors below their respective fields.
      if (result.error) applyFieldErrors(form.setError, result.error.fieldErrors);
      return;
    }
    const response = result.data as TResponse;
    setLastSaved({ values, response });
    const number = documentNumberOf(response);
    toast.success(number ? `${documentLabel ?? "Document"} ${number} saved.` : MESSAGES.savedSuccessfully);
    if (afterSave) afterSave({ form, response, values });
    else form.reset(defaultValues);
  };

  const loadDetails = async () => {
    if (!detailsRequest) return;
    const result = await api.get("details", detailsRequest(form.getValues()));
    if (result.ok === false) return;
    onDetails?.(result.data, form);
  };

  return {
    form,
    saving: api.state.save.loading,
    confirmBeforeSave,
    pending,
    requestSave: (values) => (confirmBeforeSave ? setPending(values) : void save(values)),
    confirmSave: async () => {
      if (pending) await save(pending);
    },
    cancelSave: () => setPending(null),
    // Cancel: chalu aslele calls thambavto aani form reset (doc section 19.3); badal asel tar aadhi vicharto
    cancel: () => {
      if (isDirty) {
        setConfirmDiscard(true);
        return;
      }
      api.cancelAll();
      form.reset(defaultValues);
    },
    confirmDiscard,
    discard: () => {
      setConfirmDiscard(false);
      api.cancelAll();
      form.reset(defaultValues);
    },
    keepEditing: () => setConfirmDiscard(false),
    lastSaved,
    previewOpen,
    setPreviewOpen,
    loadDetails,
    loadingDetails: api.state.details.loading,
  };
}

// Fills the form with values returned by "Get details" (changes are marked as dirty).
export function fillFormValues<TValues extends FieldValues>(form: UseFormReturn<TValues>, values: Partial<TValues> | undefined) {
  if (!values) return;
  for (const [key, value] of Object.entries(values)) {
    form.setValue(key as Path<TValues>, value as PathValue<TValues, Path<TValues>>, { shouldDirty: true });
  }
}
