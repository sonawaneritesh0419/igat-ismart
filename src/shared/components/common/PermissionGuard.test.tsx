import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { createMemoryRouter, RouterProvider } from "react-router";
import { PermissionGate } from "./PermissionGate";
import { PermissionGuard } from "./PermissionGuard";
import { ProtectedRoute } from "./ProtectedRoute";

type FakeAuth = { status: string; permissions: string[]; logoutReason?: string | null };

function setup(auth: FakeAuth, start: string) {
  const store = configureStore({ reducer: { auth: () => ({ logoutReason: null, ...auth }) } });
  const router = createMemoryRouter(
    [
      { path: "/login", element: <div>LOGIN PAGE</div> },
      { path: "/unauthorized", element: <div>UNAUTHORIZED PAGE</div> },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "/cargo/x",
            element: (
              <PermissionGuard permissions={["cargo:access", "transaction:view"]}>
                <div>CARGO PAGE</div>
              </PermissionGuard>
            ),
          },
          {
            path: "/buttons",
            element: (
              <div>
                <PermissionGate permission="transaction:create">
                  <button>Submit</button>
                </PermissionGate>
                <PermissionGate permission={["report:print", "report:export"]} mode="any">
                  <button>Print</button>
                </PermissionGate>
                <PermissionGate permission="transaction:approve" fallback={<span>no approve</span>}>
                  <button>Approve</button>
                </PermissionGate>
              </div>
            ),
          },
        ],
      },
    ],
    { initialEntries: [start] },
  );
  render(
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>,
  );
  return router;
}

// Guards 
describe("route guards and PermissionGate", () => {
  it("not logged in: goes to login and remembers the wanted URL", async () => {
    const router = setup({ status: "unauthenticated", permissions: [] }, "/cargo/x");
    expect(await screen.findByText("LOGIN PAGE")).toBeTruthy();
    expect(router.state.location.state).toEqual({ from: "/cargo/x" });
  });

  it("manual sign out: login without the remembered URL", async () => {
    const router = setup({ status: "unauthenticated", permissions: [], logoutReason: "manual" }, "/cargo/x");
    await screen.findByText("LOGIN PAGE");
    expect(router.state.location.state).toBeFalsy();
  });

  it("logged in without permission: Unauthorized page", async () => {
    setup({ status: "authenticated", permissions: ["airlines:access", "transaction:view"] }, "/cargo/x");
    expect(await screen.findByText("UNAUTHORIZED PAGE")).toBeTruthy();
  });

  it("logged in with permission: the page", async () => {
    setup({ status: "authenticated", permissions: ["cargo:access", "transaction:view"] }, "/cargo/x");
    expect(await screen.findByText("CARGO PAGE")).toBeTruthy();
  });

  it("PermissionGate hides or shows buttons", async () => {
    setup({ status: "authenticated", permissions: ["report:print"] }, "/buttons");
    expect(await screen.findByText("Print")).toBeTruthy();
    expect(screen.queryByText("Submit")).toBeNull();
    expect(screen.getByText("no approve")).toBeTruthy();
  });
});
