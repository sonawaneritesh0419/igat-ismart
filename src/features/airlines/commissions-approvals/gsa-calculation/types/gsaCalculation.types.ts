import type { SelectLookup } from "@/shared/types";

// GSA calculation: form and API types (fields follow the old system screen)

// One row returned by "Get details"
export type GsaCalculationLine = { id: string; ticketNumber: string; tourCode: string; fareBasis: string; basic: string; iata: string; or: string; gsaCommission: string; location: string };

// Form values (all text; dates as yyyy-MM-dd)
export type GsaCalculationFormValues = {
  airline: string;
  saleOrRefund: string;
  fortnight: string;
  month: string;
  gsaCommissionPercent: string;
  station: string;
  location: string;
};

// Body for the backend
export type GsaCalculationRequest = Partial<GsaCalculationFormValues>;

// 201 Created
export type GsaCalculationResponse = { documentNumber: string };

// "Get details" response
export type GsaCalculationDetails = { rows?: GsaCalculationLine[] };

// Complete payload printed after a successful save (ready for the future API)
export type GsaCalculationPayload = { operation: "CREATE"; data: GsaCalculationRequest };

export type GsaCalculationLookups = { airlines: SelectLookup; locations: SelectLookup };
