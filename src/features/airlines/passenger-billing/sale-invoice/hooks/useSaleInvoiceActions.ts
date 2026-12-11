import type { SaleInvoiceFormValues } from "../types/saleInvoice.types";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { getRoute } from "@/shared/constants";
import { useApi } from "@/shared/hooks";
import { applyFieldErrors } from "@/shared/utils";
import { saleInvoiceApi } from "../api/saleInvoiceApi";
import { toSaleInvoiceRequest } from "../api/saleInvoiceMappers";
import { defaultValues, TICKET_DETAILS_ROUTE_ID } from "../constants/saleInvoiceDefaults";
import { saveDraft, setLastSaved } from "../store/saleInvoiceSlice";
import type { SaleInvoiceSaveResponse } from "../types/saleInvoiceApi.types";
import type { SaleInvoiceFormApi } from "./useSaleInvoiceForm";

// Buttons che kaam (doc section 7): Submit -> confirm -> save, Cancel, Print, Ticket details
type Options = {
  form: SaleInvoiceFormApi;
  // Print var code aivaji nav dakhavnyasathi
  costCentreName?: (code: string) => string | undefined;
  onSaved?: () => void;
};

export function useSaleInvoiceActions({ form, costCentreName, onSaved }: Options) {
  const api = useApi();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [pending, setPending] = useState<SaleInvoiceFormValues | null>(null);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const saving = api.state.save.loading;

  // Paise cha screen: save aadhi vicharto (doc section 7)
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

  const cancel = () => (form.formState.isDirty ? setConfirmDiscard(true) : form.reset(defaultValues));
  const discard = () => {
    setConfirmDiscard(false);
    form.reset(defaultValues);
  };

  // Ticket details: form chi values Redux madhe thevun pudhchya page var jato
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
