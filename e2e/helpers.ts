import { expect, type Page } from "@playwright/test";

export const PASSWORD = "demo123";

// Sign in from the login page (mock users: admin, airlines.user, cargo.user)

export async function signIn(page: Page, userName = "admin") {
  await page.goto("/login");
  await expect(page.getByText("April 2026 – March 2027")).toBeVisible(); // financial year is displayed
  await page.getByLabel("User name").fill(userName);
  await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Home" })).toBeVisible();
}

// Select an option from the dropdown (Base UI select)
export async function choose(page: Page, label: string, option: string | RegExp) {
  await page.getByRole("combobox", { name: label, exact: true }).click();
  await page.getByRole("option", { name: option }).first().click();
}

// Check that the page does not scroll horizontally (responsive check)
export async function expectNoHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  expect(overflow).toBe(false);
}

export const isWide = (page: Page) => (page.viewportSize()?.width ?? 0) >= 801;
