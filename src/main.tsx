import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import { logout, refreshAccessToken, tokenStorage } from "@/features/auth";
import { configureApiAuth } from "@/shared/api";
import App from "./app/App.tsx";
import { store } from "./app/store";

// Pass auth functions to apiClient from main.tsx.
// This prevents shared/api from importing features/auth.

configureApiAuth({
  getAccessToken: () => tokenStorage.get(),
  refreshAccessToken,
  onSessionExpired: () => {
    if (store.getState().auth.status === "authenticated") void store.dispatch(logout("expired"));
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
