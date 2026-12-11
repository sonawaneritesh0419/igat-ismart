import type { SearchLookup, SelectLookup } from "@/shared/types";

// Journal voucher: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type JournalVoucherFormValues = {
  voucherDate: string;
  particulars: string;
  debitAccount: string;
  creditAccount: string;
  amount: string;
  costCentre: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type JournalVoucherRequest = Partial<JournalVoucherFormValues>;

// 201 Created
export type JournalVoucherResponse = { documentNumber: string };

export type JournalVoucherLookups = { accounts: SearchLookup; costCentres: SelectLookup };
