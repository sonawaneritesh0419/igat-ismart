import type { SelectLookup } from "@/shared/types";

// PSR download: form and API types (fields follow the old system screen)

// Form values (all text; dates as yyyy-MM-dd)
export type PsrDownloadFormValues = {
  airline: string;
  fortnight: string;
  month: string;
  // "Get details": sale / refund
  saleOrRefund: string;
};

// Body for the backend
export type PsrDownloadRequest = Partial<PsrDownloadFormValues>;

// 201 Created
export type PsrDownloadResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type PsrDownloadPayload = { operation: "CREATE"; data: PsrDownloadRequest };

export type PsrDownloadLookups = { airlines: SelectLookup };
