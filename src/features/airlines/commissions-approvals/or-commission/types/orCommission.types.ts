import type { SelectLookup } from "@/shared/types";

// OR commission: form and API types (fields follow the old system screen)

// One row returned by "Get details"
export type OrCommissionLine = { id: string; ticketNumber: string; agent: string; fare: string; orPercent: string; orAmount: string };

// Form values (all text; dates as yyyy-MM-dd)
export type OrCommissionFormValues = {
  airline: string;
  station: string;
  // "ALL" = all locations
  location: string;
  fortnight: string;
  month: string;
  saleOrRefund: string;
};

// Body for the backend
export type OrCommissionRequest = Partial<OrCommissionFormValues>;

// 201 Created
export type OrCommissionResponse = { documentNumber: string };

// "Get details" response
export type OrCommissionDetails = { rows?: OrCommissionLine[] };

// Complete payload printed after a successful save (ready for the future API)
export type OrCommissionPayload = { operation: "CREATE"; data: OrCommissionRequest };

export type OrCommissionLookups = { airlines: SelectLookup; locations: SelectLookup };
