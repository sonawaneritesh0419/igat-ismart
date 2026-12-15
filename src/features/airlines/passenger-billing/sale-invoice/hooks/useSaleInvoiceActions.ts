import type { SaleInvoiceFormValues } from "../types/saleInvoice.types";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { getRoute } from "@/shared/constants";
import { applyFieldErrors } from "@/shared/utils";
import { useAirlinesApi } from "@/features/airlines/shared";
import { saleInvoiceApi } from "../api/saleInvoiceApi";
import { toSaleInvoiceRequest } from "../api/saleInvoiceMappers";
import { defaultValues, TICKET_DETAILS_ROUTE_ID } from "../constants/saleInvoiceDefaults";
import { saveDraft, setLastSaved } from "../store/saleInvoiceSlice";
import type { SaleInvoiceSaveResponse } from "../types/saleInvoiceApi.types";
import type { SaleInvoiceFormApi } from "./useSaleInvoiceForm";

// Button actions: Submit -> confirm -> save, Cancel, Print, Ticket details.
type Options = {
  form: SaleInvoiceFormApi;
  // Display the name instead of the code in Print view.
  costCentreName?: (code: string) => string | undefined;
  onSaved?: () => void;
};

export function useSaleInvoiceActions({ form, costCentreName, onSaved }: Options) {
  const api = useAirlinesApi();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [pending, setPending] = useState<SaleInvoiceFormValues | null>(null);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const saving = api.state.save.loading;

  // Financial screen: Ask for confirmation before saving.
  const requestSave = (values: SaleInvoiceFormValues) => setPending(values);

  const confirmSave = async () => {
    if (!pending) return;
    const result = await api.post<SaleInvoiceSaveResponse>("save", saleInvoiceApi.save(toSaleInvoiceRequest(pending)));
    setPending(null);
    if (result.ok === false) {
      if (result.error) applyFieldErrors(form.setError, result.error.fieldErrors);
      return;
    }
    if (result.data) {
      const saved = result.data;
      const values = form.getValues();
      dispatch(setLastSaved({ ...saved, values, costCentreName: costCentreName?.(values.costCentre) }));
      toast.success(`Sale invoice ${saved.invoiceNumber} saved.`);
      form.reset(defaultValues);
      onSaved?.();
    }
  };

  // Cancel: Stop ongoing requests and reset the form.
  const { isDirty } = form.formState;
  const cancel = () => {
    if (isDirty) return setConfirmDiscard(true);
    api.cancelAll();
    form.reset(defaultValues);
  };
  const discard = () => {
    setConfirmDiscard(false);
    api.cancelAll();
    form.reset(defaultValues);
  };

  // Ticket details: Save the form values in Redux and navigate to the next page.
  const openTicketDetails = () => {
    dispatch(saveDraft(form.getValues()));
    setLeaving(true);
  };
  useEffect(() => {
    if (leaving) navigate(getRoute(TICKET_DETAILS_ROUTE_ID).path);
  }, [leaving, navigate]);

  return {
    saving,
    leaving,
    pending,
    requestSave,
    confirmSave,
    cancelSave: () => setPending(null),
    cancel,
    confirmDiscard,
    discard,
    keepEditing: () => setConfirmDiscard(false),
    previewOpen,
    setPreviewOpen,
    openTicketDetails,
  };
}
