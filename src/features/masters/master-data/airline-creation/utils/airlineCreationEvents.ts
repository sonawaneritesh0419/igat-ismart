// import { toast } from "sonner";
// import { pageEventNote, pageEventsEnabled } from "@/shared/config";
// import type { AirlineCreationPayload, AirlineCreationResponse } from "../types/airlineCreation.types";

// // =====================================================================
// // Page events: Masters & Common > Master Data > Airline creation
// // 1. logAirlineCreationEvent: before the request goes out (alert + console.log of URL and data).
// // 2. logAirlineCreationPayload: after a successful save (console.log of the complete payload).
// // Today the data goes to the mock server. When the backend API is ready, set
// // "useMock": false in config.json and this same data goes to the API (no change on this page).
// // On / off: "logRequests" in config.json (null = on in mock / development).
// // =====================================================================

// export const AIRLINE_CREATION_PAGE = "Masters & Common > Master Data > Airline creation";

// type PageRequest = { url: string; method?: string; body?: unknown; params?: unknown };

// // Log a button event and return the same request unchanged
// export function logAirlineCreationEvent<T extends PageRequest>(event: string, request: T): T {
//   if (!pageEventsEnabled()) return request;
//   console.log(`[${AIRLINE_CREATION_PAGE}] ${event} -> ${request.method ?? "GET"} ${request.url}`);
//   console.log(`[${AIRLINE_CREATION_PAGE}] ${event} - data for backend:`, request.body ?? request.params ?? "(no data)");
//   toast.info(`${event}: Airline creation`, { description: pageEventNote(), id: `${AIRLINE_CREATION_PAGE}-${event}` });
//   return request;
// }

// // Log the complete payload after the save succeeded (for future API integration)
// export function logAirlineCreationPayload(payload: AirlineCreationPayload, response: AirlineCreationResponse) {
//   if (!pageEventsEnabled()) return;
//   console.log(`[${AIRLINE_CREATION_PAGE}] API Ready Payload:`, payload);
//   console.log(`[${AIRLINE_CREATION_PAGE}] Saved as:`, response?.documentNumber ?? "(no number)");
// }


import { toast } from "sonner";
import { env } from "@/shared/config";
import type { AirlineCreationPayload, AirlineCreationResponse } from "../types/airlineCreation.types";

// =====================================================================
// Page events: Masters & Common > Master Data > Airline creation
// 1. logAirlineCreationEvent: before the request goes out (alert + console.log of URL and data).
// 2. logAirlineCreationPayload: after a successful save (console.log of the complete payload).
// Today the data goes to the mock server. When the backend API is ready, set
// "useMock": false in config.json and this same data goes to the API (no change on this page).
// On / off: "logRequests" in config.json (null = on in mock / development, off in production).
// This file depends only on `env`, so it works without any other shared logging file.
// =====================================================================

export const AIRLINE_CREATION_PAGE = "Masters & Common > Master Data > Airline creation";

type PageRequest = { url: string; method?: string; body?: unknown; params?: unknown };

// Logging switch: config.json "logRequests", or on by default in mock / development
function eventsEnabled(): boolean {
  return env.logRequests ?? (env.useMock || env.isDev);
}

// Text under the alert: where the data went
function eventNote(): string {
  return env.useMock
    ? "Mock mode: data printed in the browser console (F12). It will be sent to the backend API when it is connected."
    : "Sent to the backend API. Data printed in the browser console (F12).";
}

// Log a button event and return the same request unchanged
export function logAirlineCreationEvent<T extends PageRequest>(event: string, request: T): T {
  if (!eventsEnabled()) return request;
  console.log(`[${AIRLINE_CREATION_PAGE}] ${event} -> ${request.method ?? "GET"} ${request.url}`);
  console.log(`[${AIRLINE_CREATION_PAGE}] ${event} - data for backend:`, request.body ?? request.params ?? "(no data)");
  toast.info(`${event}: Airline creation`, { description: eventNote(), id: `${AIRLINE_CREATION_PAGE}-${event}` });
  return request;
}

// Log the complete payload after the save succeeded (for future API integration)
export function logAirlineCreationPayload(payload: AirlineCreationPayload, response: AirlineCreationResponse) {
  if (!eventsEnabled()) return;
  console.log(`[${AIRLINE_CREATION_PAGE}] API Ready Payload:`, payload);
  console.log(`[${AIRLINE_CREATION_PAGE}] Saved as:`, response?.documentNumber ?? "(no number)");
}