import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({ toast: { error: vi.fn(), info: vi.fn(), success: vi.fn() } }));

import { configureStore } from "@reduxjs/toolkit";
import { apiClient, configureApiAuth, ENDPOINTS } from "@/shared/api";
import { refreshAccessToken } from "../api/authApi";
import { tokenStorage } from "../utils/tokenStorage";
import { authReducer, login, logout, restoreSession, setLocation } from "./authSlice";

function makeStore() {
  const store = configureStore({ reducer: { auth: authReducer } });
  configureApiAuth({
    getAccessToken: () => tokenStorage.get(),
    refreshAccessToken,
    onSessionExpired: () => {
      if (store.getState().auth.status === "authenticated") void store.dispatch(logout("expired"));
    },
  });
  return store;
}

beforeEach(() => tokenStorage.clear());

// Login, session restoration, token refresh, and logout.
describe("auth session", () => {
  it("restore without a session ends unauthenticated", async () => {
    const store = makeStore();
    expect(store.getState().auth.status).toBe("restoring");
    await store.dispatch(restoreSession());
    expect(store.getState().auth.status).toBe("unauthenticated");
  });

  it("restore runs once even if dispatched twice", async () => {
    const store = makeStore();
    const spy = vi.spyOn(apiClient, "request");
    await Promise.all([store.dispatch(restoreSession()), store.dispatch(restoreSession())]);
    expect(spy.mock.calls.filter((call) => (call[0] as { url?: string }).url === ENDPOINTS.authRefresh)).toHaveLength(1);
    spy.mockRestore();
  });

  it("wrong password is rejected with the server message", async () => {
    const store = makeStore();
    await store.dispatch(restoreSession());
    const result = await store.dispatch(login({ userName: "admin", password: "bad", financialYear: "2026-27" }));
    expect(login.rejected.match(result)).toBe(true);
    expect((result.payload as { message: string }).message).toBe("Invalid user name or password.");
    expect(tokenStorage.get()).toBeNull();
  });

  it("login keeps the token in memory, stores the FY; a reload restores the session", async () => {
    const store = makeStore();
    await store.dispatch(restoreSession());
    await store.dispatch(login({ userName: "admin", password: "demo123", financialYear: "2025-26" }));
    const auth = store.getState().auth;
    expect(auth.status).toBe("authenticated");
    expect(auth.financialYear).toBe("2025-26");
    expect(auth.location).toBe("Head Office");
    expect(tokenStorage.get()).toMatch(/^mock-access/);

    tokenStorage.clear(); // Simulates a reload: in-memory data is cleared.
    const reloaded = makeStore();
    await reloaded.dispatch(restoreSession());
    expect(reloaded.getState().auth.status).toBe("authenticated");
    expect(reloaded.getState().auth.financialYear).toBe("2025-26");
  });

  it("location can be changed from Home", async () => {
    const store = makeStore();
    await store.dispatch(restoreSession());
    await store.dispatch(login({ userName: "admin", password: "demo123", financialYear: "2026-27" }));
    store.dispatch(setLocation("Mumbai"));
    expect(store.getState().auth.location).toBe("Mumbai");
  });

  it("refresh impossible: logout with reason expired", async () => {
    const store = makeStore();
    await store.dispatch(restoreSession());
    await store.dispatch(login({ userName: "admin", password: "demo123", financialYear: "2026-27" }));
    localStorage.removeItem("ismart-mock-session"); // The server session has expired.
    tokenStorage.set("expired-token");
    await apiClient.get(ENDPOINTS.authMe).catch(() => {});
    await vi.waitFor(() => expect(store.getState().auth.status).toBe("unauthenticated"), { timeout: 3000 });
    expect(store.getState().auth.logoutReason).toBe("expired");
  });

  it("logout clears everything and tells the other tabs", async () => {
    const received: unknown[] = [];
    const channel = new BroadcastChannel("ismart-auth");
    channel.onmessage = (event) => received.push(event.data);
    const store = makeStore();
    await store.dispatch(restoreSession());
    await store.dispatch(login({ userName: "cargo.user", password: "demo123", financialYear: "2026-27" }));
    await store.dispatch(logout("manual"));
    expect(store.getState().auth.status).toBe("unauthenticated");
    expect(tokenStorage.get()).toBeNull();
    expect(localStorage.getItem("ismart-financial-year")).toBeNull();
    await vi.waitFor(() => expect(received).toHaveLength(1));
    expect((received[0] as { type: string }).type).toBe("logout");
    channel.close();
  });
});
