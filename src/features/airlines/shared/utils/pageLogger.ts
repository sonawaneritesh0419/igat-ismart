import { toast } from "sonner";
import { env } from "@/shared/config";

// =====================================================================
// Page logger for Airlines screens (used by each page's events file).
// 1. logEvent: before a request goes out (alert + console.log of URL and data).
// 2. logPayload: after a successful save / Show (console.log of the complete payload).
// Today the data goes to the mock server. When the backend API is ready, set
// "useMock": false in config.json and the same data goes to the API (no change on the pages).
// This file depends only on `env`, so it works without any other shared logging file.
// =====================================================================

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

// page: full menu path (shown in the console), label: short screen name (shown in the alert)
export function createPageLogger(page: string, label: string) {
  return {
    // Log a button event and return the same request unchanged
    logEvent<T extends PageRequest>(event: string, request: T): T {
      if (!eventsEnabled()) return request;
      console.log(`[${page}] ${event} -> ${request.method ?? "GET"} ${request.url}`);
      console.log(`[${page}] ${event} - data for backend:`, request.body ?? request.params ?? "(no data)");
      toast.info(`${event}: ${label}`, { description: eventNote(), id: `${page}-${event}` });
      return request;
    },
    // Log the complete API-ready payload (and the saved number when there is one)
    logPayload(payload: unknown, documentNumber?: string) {
      if (!eventsEnabled()) return;
      console.log(`[${page}] API Ready Payload:`, payload);
      if (documentNumber !== undefined) console.log(`[${page}] Saved as:`, documentNumber || "(no number)");
    },
  };
}
