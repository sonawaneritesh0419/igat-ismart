import { toast } from "sonner";
import { env } from "@/shared/config";
import type { DebtorCreationPayload, DebtorCreationResponse } from "../types/debtorCreation.types";

// =====================================================================
// Page events: Masters & Common > Master Data > Debtor creation
// 1. logDebtorCreationEvent: before the request goes out (alert + console.log of URL and data).
// 2. logDebtorCreationPayload: after a successful save (console.log of the complete payload).
// Today the data goes to the mock server. When the backend API is ready, set
// "useMock": false in config.json and this same data goes to the API (no change on this page).
// On / off: "logRequests" in config.json (null = on in mock / development, off in production).
// This file depends only on `env`, so it works without any other shared logging file.
// =====================================================================

export const DEBTOR_CREATION_PAGE = "Masters & Common > Master Data > Debtor creation";

type PageRequest = { url: string; method?: string; body?: unknown; params?: unknown };

// Logging switch: "logRequests" from config.json when the project has it,
// otherwise on in mock / development. Read safely because older env.ts files do not have this key.
function eventsEnabled(): boolean {
  const logRequests = (env as { logRequests?: boolean | null }).logRequests;
  return logRequests ?? (env.useMock || env.isDev);
}

// Text under the alert: where the data went
function eventNote(): string {
  return env.useMock
    ? "Mock mode: data printed in the browser console (F12). It will be sent to the backend API when it is connected."
    : "Sent to the backend API. Data printed in the browser console (F12).";
}

// Log a button event and return the same request unchanged
export function logDebtorCreationEvent<T extends PageRequest>(event: string, request: T): T {
  if (!eventsEnabled()) return request;
  console.log(`[${DEBTOR_CREATION_PAGE}] ${event} -> ${request.method ?? "GET"} ${request.url}`);
  console.log(`[${DEBTOR_CREATION_PAGE}] ${event} - data for backend:`, request.body ?? request.params ?? "(no data)");
  toast.info(`${event}: Debtor creation`, { description: eventNote(), id: `${DEBTOR_CREATION_PAGE}-${event}` });
  return request;
}

// Log the complete payload after the save succeeded (for future API integration)
export function logDebtorCreationPayload(payload: DebtorCreationPayload, response: DebtorCreationResponse) {
  if (!eventsEnabled()) return;
  console.log(`[${DEBTOR_CREATION_PAGE}] API Ready Payload:`, payload);
  console.log(`[${DEBTOR_CREATION_PAGE}] Saved as:`, response?.documentNumber ?? "(no number)");
}
