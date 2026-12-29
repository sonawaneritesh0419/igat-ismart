import type { SelectLookup } from "@/shared/types";

// Zone entry: form and API types

// One city code row. useFieldArray needs an object per row, so the code sits in "code".
export type CityCodeRow = { code: string };

// Form values (all text)
export type ZoneEntryFormValues = {
  zone: string;
  airline: string;
  tourCode: string;
  // "Define city code in above zone": dynamic rows (1 by default, + adds, delete removes)
  cityCodes: CityCodeRow[];
};

// Body for the backend: city codes go as a plain list of filled codes
export type ZoneEntryRequest = Partial<Omit<ZoneEntryFormValues, "cityCodes">> & { cityCodes?: string[] };

// 201 Created
export type ZoneEntryResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type ZoneEntryPayload = { operation: "CREATE"; data: ZoneEntryRequest };

export type ZoneEntryLookups = { airlines: SelectLookup };
