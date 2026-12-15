import { useState } from "react";
import { useForm, type DefaultValues, type FieldValues, type Path, type PathValue, type UseFormReturn } from "react-hook-form";
import { toast } from "sonner";
import { MESSAGES } from "@/shared/constants";
import type { ApiModule, ApiRequest } from "@/shared/types";
import { applyFieldErrors } from "@/shared/utils";
import { useApi } from "./useApi";

// =====================================================================
// useEntryForm: entry screens (masters, receipts, payments, notes) cha common kaam (doc section 9):
// form, Submit (paise asel tar aadhi confirm), Cancel (badal asel tar vicharto),
// Get details, shevatcha save kelela document (Print sathi).
// VALIDATION: Phase 8 pasun band; nantar ithe `resolver` option yeil.
//   const entry = useEntryForm({ defaultValues, saveRequest: (v) => cashReceiptApi.save(toRequest(v)), confirmBeforeSave: true });
// =====================================================================

export type SavedEntry<TValues, TResponse> = { values: TValues; response: TResponse };

type EntryFormOptions<TValues extends FieldValues, TResponse> = {
  defaultValues: TValues;
  saveRequest: (values: TValues) => ApiRequest;
  // Paise che screens: save aadhi "Are you sure?" (doc section 7)
  confirmBeforeSave?: boolean;
  // Toast madhe dakhvaycha document nav (udaharan "Cash receipt")
  documentLabel?: string;
  // Save nantar form kasa thevaycha (default: defaultValues ne reset)
  afterSave?: (context: { form: UseFormReturn<TValues>; response: TResponse; values: TValues }) => void;
  // "Get details" button: server kadun mahiti aanun form / grid bharto
  detailsRequest?: (values: TValues) => ApiRequest;
  onDetails?: (data: unknown, form: UseFormReturn<TValues>) => void;
  // Phase 14: kontya module chi entry (AIRLINES_API_MODULE, CARGO_API_MODULE...)
  module?: ApiModule;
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
  module,
}: EntryFormOptions<TValues, TResponse>): EntryForm<TValues, TResponse> {
  const api = useApi({ module });
  const form = useForm<TValues>({ defaultValues: defaultValues as DefaultValues<TValues> });
  const [pending, setPending] = useState<TValues | null>(null);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [lastSaved, setLastSaved] = useState<SavedEntry<TValues, TResponse> | null>(null);
  // Render madhe vachla tarach React Hook Form isDirty mojto (proxy subscription)
  const { isDirty } = form.formState;

  const save = async (values: TValues) => {
    const result = await api.post<TResponse>("save", saveRequest(values));
    setPending(null);
    if (result.ok === false) {
      // Backend che field errors tyach field khali (doc section 10, rule 13)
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

// "Get details" ne aalele values form madhe bharto (badal "dirty" mhanun mojle jatat)
export function fillFormValues<TValues extends FieldValues>(form: UseFormReturn<TValues>, values: Partial<TValues> | undefined) {
  if (!values) return;
  for (const [key, value] of Object.entries(values)) {
    form.setValue(key as Path<TValues>, value as PathValue<TValues, Path<TValues>>, { shouldDirty: true });
  }
}
