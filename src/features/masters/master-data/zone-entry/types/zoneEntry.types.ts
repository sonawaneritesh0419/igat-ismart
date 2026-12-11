import type { SelectLookup } from "@/shared/types";

// Zone entry: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type ZoneEntryFormValues = {
  zone: string;
  airline: string;
  tourCode: string;
  cityCodes: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type ZoneEntryRequest = Partial<ZoneEntryFormValues>;

// 201 Created
export type ZoneEntryResponse = { documentNumber: string };

export type ZoneEntryLookups = { airlines: SelectLookup };
