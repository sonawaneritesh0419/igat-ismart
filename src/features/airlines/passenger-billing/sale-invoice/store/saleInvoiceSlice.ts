import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SaleInvoiceFormValues, SavedSaleInvoice } from "../types/saleInvoice.types";

// Redux madhe fakt don goshti (doc section 1):
// draft: Ticket details la jatana form chi values (parat aalyavar form bharto)
// lastSaved: shevatcha save kelela invoice (Print sathi)
export type SaleInvoiceState = {
  draft: SaleInvoiceFormValues | null;
  lastSaved: SavedSaleInvoice | null;
};

const initialState: SaleInvoiceState = { draft: null, lastSaved: null };

const saleInvoiceSlice = createSlice({
  name: "saleInvoice",
  initialState,
  reducers: {
    saveDraft: (state, action: PayloadAction<SaleInvoiceFormValues>) => {
      state.draft = action.payload;
    },
    clearDraft: (state) => {
      state.draft = null;
    },
    setLastSaved: (state, action: PayloadAction<SavedSaleInvoice>) => {
      state.lastSaved = action.payload;
    },
  },
});

export const { saveDraft, clearDraft, setLastSaved } = saleInvoiceSlice.actions;
export const saleInvoiceReducer = saleInvoiceSlice.reducer;

type WithSaleInvoice = { saleInvoice: SaleInvoiceState };
export const selectSaleInvoiceDraft = (state: WithSaleInvoice) => state.saleInvoice.draft;
export const selectLastSavedSaleInvoice = (state: WithSaleInvoice) => state.saleInvoice.lastSaved;
