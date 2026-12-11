import type { TicketInventoryReceiptFormValues } from "../types/ticketInventoryReceipt.types";

// Form -> multipart FormData (doc section 10: rule 8 files, rule 10 fakt mahit keys).
// Total pathavat nahi (calculated, rule 9). Rikama Coupon pathavat nahi (rule 1).
export function toTicketInventoryReceiptFormData(values: TicketInventoryReceiptFormValues): FormData {
  const data = new FormData();
  data.append("mode", values.mode);
  data.append("stockType", values.stockType);
  data.append("receiptDate", values.receiptDate);
  data.append("airlineCode", values.airlineCode);
  data.append("prefix", values.prefix.trim());
  data.append("seriesFrom", values.seriesFrom.trim());
  data.append("seriesTo", values.seriesTo.trim());
  if (values.coupon.trim()) data.append("coupon", values.coupon.trim());
  if (values.mode === "AUTOMATED" && values.file) data.append("file", values.file);
  return data;
}
