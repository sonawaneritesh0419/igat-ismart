import type { SelectLookup } from "@/shared/types";

// PSR download: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type PsrDownloadFormValues = {
  airline: string;
  fortnight: string;
  month: string;
  saleOrRefund: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type PsrDownloadRequest = Partial<PsrDownloadFormValues>;

// 201 Created
export type PsrDownloadResponse = { documentNumber: string };

export type PsrDownloadLookups = { airlines: SelectLookup };
