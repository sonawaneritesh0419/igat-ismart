// Manifest entry: form aani API che types (doc section 6)

// Ek ol (line item) – Proposed columns
export type ManifestEntryLine = { awbNumber: string; pieces: string; weight: string; origin: string; destination: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type ManifestEntryFormValues = {
  flightNumber: string;
  flightDate: string;
  numberOfAwbs: string;
  lines: ManifestEntryLine[];
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type ManifestEntryRequest = Partial<Omit<ManifestEntryFormValues, "numberOfAwbs">>;

// 201 Created
export type ManifestEntryResponse = { documentNumber: string };
