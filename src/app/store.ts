import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { saleInvoiceReducer } from "@/features/airlines/passenger-billing/sale-invoice";
import { authReducer } from "@/features/auth";

// Redux store : Stores only auth data (user, permissions, financial year)
// and the future Sale Invoice slice. Server data is handled by TanStack Query / useApi.

export const store = configureStore({
  reducer: {
    auth: authReducer,
    saleInvoice: saleInvoiceReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
