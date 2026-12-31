import type { SelectLookup } from "@/shared/types";

// TDS calculation: form and API types (fields follow the old system screen)

// Form values (all text; dates as yyyy-MM-dd)
export type TdsCalculationFormValues = {
  airline: string;
  fortnight: string;
  month: string;
};

// Body for the backend
export type TdsCalculationRequest = Partial<TdsCalculationFormValues>;

// 201 Created
export type TdsCalculationResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type TdsCalculationPayload = { operation: "CREATE"; data: TdsCalculationRequest };

export type TdsCalculationLookups = { airlines: SelectLookup };
