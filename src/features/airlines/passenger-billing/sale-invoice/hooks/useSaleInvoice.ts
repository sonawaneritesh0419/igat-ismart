import { useSelector } from "react-redux";
import { selectLastSavedSaleInvoice } from "../store/saleInvoiceSlice";
import { useSaleInvoiceActions } from "./useSaleInvoiceActions";
import { useSaleInvoiceForm } from "./useSaleInvoiceForm";
import { useSaleInvoiceList } from "./useSaleInvoiceList";

// Page hook: Screen la lagnara sagla ekach thikani (doc section 9)
export function useSaleInvoice() {
  const formState = useSaleInvoiceForm();
  const list = useSaleInvoiceList();
  const actions = useSaleInvoiceActions({
    form: formState.form,
    costCentreName: (code) => formState.costCentres.options.find((option) => option.code === code)?.name,
    onSaved: list.table.refetch,
  });
  const lastSaved = useSelector(selectLastSavedSaleInvoice);
  return { ...formState, list, actions, lastSaved };
}
