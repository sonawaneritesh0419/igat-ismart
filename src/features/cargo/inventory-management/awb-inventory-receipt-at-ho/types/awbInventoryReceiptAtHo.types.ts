import type { SelectLookup } from "@/shared/types";

// AWB inventory receipt at HO: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type AwbInventoryReceiptAtHoFormValues = {
  receiptDate: string;
  airline: string;
  prefix: string;
  seriesFrom: string;
  seriesTo: string;
  total: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type AwbInventoryReceiptAtHoRequest = Partial<Omit<AwbInventoryReceiptAtHoFormValues, "total">>;

// 201 Created
export type AwbInventoryReceiptAtHoResponse = { documentNumber: string };

export type AwbInventoryReceiptAtHoLookups = { airlines: SelectLookup };
