import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import { logout, refreshAccessToken, tokenStorage } from "@/features/auth";
import { configureApiAuth } from "@/shared/api";
import { loadRuntimeConfig, RuntimeConfigError } from "@/shared/config";
import App from "./app/App.tsx";
import { store } from "./app/store";

// Provide auth functions to apiClient (store and interceptors are connected in main.tsx).
// This prevents shared/api from importing features/auth.

configureApiAuth({
  getAccessToken: () => tokenStorage.get(),
  refreshAccessToken,
  onSessionExpired: () => {
    if (store.getState().auth.status === "authenticated") void store.dispatch(logout("expired"));
  },
});

const root = createRoot(document.getElementById("root")!);

// If config.json is invalid or missing, show the reason instead of a blank page.
// (React has not started yet, so use plain HTML; set text using textContent, not markup.)
function showConfigError(error: unknown) {
  const message = error instanceof RuntimeConfigError ? error.message : "Could not start the application.";
  const box = document.createElement("div");
  box.setAttribute("role", "alert");
  box.className = "mx-auto mt-[15vh] max-w-xl p-6 text-foreground";
  const title = document.createElement("h1");
  title.className = "mb-3 text-xl font-semibold";
  title.textContent = "Application configuration error";
  const details = document.createElement("pre");
  details.className = "whitespace-pre-wrap rounded-md bg-muted p-3 text-sm";
  details.textContent = message;
  const hint = document.createElement("p");
  hint.className = "mt-3 text-muted-foreground";
  hint.textContent = "Please contact the IT team. After config.json is fixed, reload this page.";
  box.append(title, details, hint);
  document.getElementById("root")!.replaceChildren(box);
}

// Load config.json first (settings that can be changed without redeployment), then start the App.
loadRuntimeConfig()
  .then(() => {
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  })
  .catch((error: unknown) => {
    root.unmount();
    showConfigError(error);
  });
