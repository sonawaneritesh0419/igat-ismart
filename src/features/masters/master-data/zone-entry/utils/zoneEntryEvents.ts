import { toast } from "sonner";
import { env } from "@/shared/config";
import type { ZoneEntryPayload, ZoneEntryResponse } from "../types/zoneEntry.types";

// =====================================================================
// Page events: Masters & Common > Master Data > Zone entry
// 1. logZoneEntryEvent: before the request goes out (alert + console.log of URL and data).
// 2. logZoneEntryPayload: after a successful save (console.log of the complete payload).
// Today the data goes to the mock server. When the backend API is ready, set
// "useMock": false in config.json and this same data goes to the API (no change on this page).
// This file depends only on `env`, so it works without any other shared logging file.
// =====================================================================

export const ZONE_ENTRY_PAGE = "Masters & Common > Master Data > Zone entry";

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
export function logZoneEntryEvent<T extends PageRequest>(event: string, request: T): T {
  if (!eventsEnabled()) return request;
  console.log(`[${ZONE_ENTRY_PAGE}] ${event} -> ${request.method ?? "GET"} ${request.url}`);
  console.log(`[${ZONE_ENTRY_PAGE}] ${event} - data for backend:`, request.body ?? request.params ?? "(no data)");
  toast.info(`${event}: Zone entry`, { description: eventNote(), id: `${ZONE_ENTRY_PAGE}-${event}` });
  return request;
}

// Log the complete payload after the save succeeded (for future API integration)
export function logZoneEntryPayload(payload: ZoneEntryPayload, response: ZoneEntryResponse) {
  if (!eventsEnabled()) return;
  console.log(`[${ZONE_ENTRY_PAGE}] API Ready Payload:`, payload);
  console.log(`[${ZONE_ENTRY_PAGE}] Saved as:`, response?.documentNumber ?? "(no number)");
}
