import { expect, test } from "@playwright/test";
import { signIn } from "./helpers";

// Login flows 
test.describe("authentication", () => {
  test("not logged in goes to the login page", async ({ page }) => {
    await page.goto("/airlines/passenger-billing/sale-invoice");
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
  });

  test("wrong password shows the server message", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByText("April 2026 – March 2027")).toBeVisible();
    await page.getByLabel("User name").fill("admin");
    await page.getByLabel("Password", { exact: true }).fill("wrong");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByText("Invalid user name or password.")).toBeVisible();
  });

  test("login goes to Home; sign out returns to login", async ({ page }) => {
    await signIn(page);
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByText("Choose business workspace")).toBeVisible();
    await page.getByRole("button", { name: "Sign out" }).click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByText("You have signed out.")).toBeVisible();
  });

  test("a user without permission sees the Unauthorized page", async ({ page }) => {
    await signIn(page, "cargo.user");
    await page.goto("/airlines/passenger-billing/sale-invoice");
    await expect(page).toHaveURL(/\/unauthorized$/);
  });
});
