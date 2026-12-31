import { pageMetaFromRoute } from "@/shared/components/common";
import type { PsrDownloadFormValues } from "../types/psrDownload.types";

export const ROUTE_ID = "airlines.psr-download";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the airline and period, then submit to download the PSR.");

export const FORM_ID = "psr-download-form";

export const defaultValues: PsrDownloadFormValues = {
  airline: "",
  fortnight: "1",
  month: "01",
  saleOrRefund: "SALE",
};
