import { useEffect, useState } from "react";
import { useForm, useWatch, type UseFormReturn } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useDebounce, useLookup } from "@/shared/hooks";
import type { LookupOption } from "@/shared/types";
import { SALE_INVOICE_ENDPOINTS } from "../api/saleInvoiceEndpoints";
import { defaultValues } from "../constants/saleInvoiceDefaults";
import { clearDraft, selectSaleInvoiceDraft } from "../store/saleInvoiceSlice";
import type { SaleInvoiceFormValues } from "../types/saleInvoice.types";

export type SaleInvoiceFormApi = UseFormReturn<SaleInvoiceFormValues>;

// Form, debtor search aani cost centres (doc section 9)
export function useSaleInvoiceForm() {
  const dispatch = useDispatch();
  const draft = useSelector(selectSaleInvoiceDraft);

  // VALIDATION: Phase 8 pasun band (nantar zodResolver ithe lavaycha)
  const form: SaleInvoiceFormApi = useForm<SaleInvoiceFormValues>({ defaultValues });

  // Ticket details varun parat aalyavar adhichi values parat bharto (form "dirty" rahto).
  // Fakt page ughadtana cha draft: ya page varun jatana thevlela draft ithe parat vaprat nahi.
  const [initialDraft] = useState(draft);
  useEffect(() => {
    if (!initialDraft) return;
    form.reset(initialDraft, { keepDefaultValues: true });
    dispatch(clearDraft());
  }, [initialDraft, dispatch, form]);

  // Debtor: classification nivadlyavarach search; type kelyavar 300 ms thambun server search
  const classification = useWatch({ control: form.control, name: "debtorClassification" });
  const debtorCode = useWatch({ control: form.control, name: "debtorCode" });
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const debtors = useLookup<LookupOption>(
    "debtors",
    SALE_INVOICE_ENDPOINTS.debtors,
    { classification, search: debouncedSearch },
    { enabled: Boolean(classification) },
  );
  const costCentres = useLookup("cost-centres", SALE_INVOICE_ENDPOINTS.costCentres);

  // User ne classification badalli tar juna debtor kadhun taka (draft restore la nahi)
  useEffect(() => {
    const subscription = form.watch((_values, { name, type }) => {
      if (name === "debtorClassification" && type === "change") {
        form.setValue("debtorCode", "", { shouldDirty: true });
        setSearch("");
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  // Nivadlelya debtor che nav lakshat theva (search badalla tari field var nav disave)
  const [knownNames, setKnownNames] = useState<Record<string, string>>({});
  const found = debtors.data?.find((option) => option.code === debtorCode);
  useEffect(() => {
    if (found && knownNames[found.code] !== found.name) {
      setKnownNames((names) => ({ ...names, [found.code]: found.name }));
    }
  }, [found, knownNames]);
  const debtorName = debtorCode ? (found?.name ?? knownNames[debtorCode]) : undefined;

  return {
    form,
    debtorName,
    debtors: {
      options: debtors.data ?? [],
      loading: debtors.isFetching,
      onSearch: setSearch,
      valueLabel: debtorName,
      disabled: !classification,
    },
    costCentres: { options: costCentres.data ?? [], loading: costCentres.isLoading },
  };
}
