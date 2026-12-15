import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

vi.mock("sonner", () => ({ toast: { error: vi.fn(), info: vi.fn(), success: vi.fn() } }));

import { configureStore } from "@reduxjs/toolkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router";
import { authReducer } from "../store/authSlice";
import { LoginForm } from "./LoginForm";

function renderLogin() {
  const store = configureStore({ reducer: { auth: authReducer } });
  render(
    <Provider store={store}>
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <MemoryRouter>
          <LoginForm />
        </MemoryRouter>
      </QueryClientProvider>
    </Provider>,
  );
  return store;
}

// Form test: Required fields and disabled Submit button while submitting. Login rules are covered.
describe("LoginForm", () => {
  it("required fields show their messages", async () => {
    renderLogin();
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Enter your user name, email or mobile number")).toBeTruthy();
    expect(screen.getByText("Enter your password")).toBeTruthy();
  });

  it("Sign in is disabled while running, then the user is logged in", async () => {
    const store = renderLogin();
    await screen.findByText("April 2026 – March 2027"); // financial years are loaded and selected
    fireEvent.change(screen.getByLabelText(/User name/), { target: { value: "admin" } });
    fireEvent.change(screen.getByLabelText(/^Password/), { target: { value: "demo123" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
    await waitFor(() => expect(screen.getByRole("button", { name: /Sign/ }).hasAttribute("disabled")).toBe(true));
    await waitFor(() => expect(store.getState().auth.status).toBe("authenticated"), { timeout: 3000 });
  });
});
