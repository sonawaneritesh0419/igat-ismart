import type { SelectLookup } from "@/shared/types";

// PSR finalization: form and API types (fields follow the old system screen)

// Form values (all text; dates as yyyy-MM-dd)
export type PsrFinalizationFormValues = {
  // "ALL" = every airline
  airline: string;
  fortnight: string;
  month: string;
};

// Body for the backend
export type PsrFinalizationRequest = Partial<PsrFinalizationFormValues>;

// 201 Created
export type PsrFinalizationResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type PsrFinalizationPayload = { operation: "CREATE"; data: PsrFinalizationRequest };

export type PsrFinalizationLookups = { airlines: SelectLookup };
