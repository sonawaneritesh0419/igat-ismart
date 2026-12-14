import { expect, test } from "@playwright/test";
import { expectNoHorizontalScroll, isWide, signIn } from "./helpers";

async function openMenu(page: import("@playwright/test").Page) {
  if (!isWide(page)) await page.getByRole("button", { name: "Menu" }).click();
  return page.getByRole("navigation", { name: "Main navigation" });
}

// Sidebar: Shows only pages the user has permission to access; mobile drawer.
test.describe("sidebar", () => {
  test("admin sees all modules", async ({ page }) => {
    await signIn(page);
    const nav = await openMenu(page);
    for (const module of ["Airlines", "Cargo", "Cab Service", "Masters & Common"]) {
      await expect(nav.getByRole("button", { name: module })).toBeVisible();
    }
  });

  test("cargo user sees only allowed modules", async ({ page }) => {
    await signIn(page, "cargo.user");
    const nav = await openMenu(page);
    await expect(nav.getByRole("button", { name: "Cargo" })).toBeVisible();
    await expect(nav.getByRole("button", { name: "Masters & Common" })).toBeVisible();
    await expect(nav.getByRole("button", { name: "Airlines" })).toHaveCount(0);
    await expect(nav.getByRole("button", { name: "Cab Service" })).toHaveCount(0);
  });

  test("search opens a page; on small screens the drawer closes after the click", async ({ page }) => {
    await signIn(page);
    const nav = await openMenu(page);
    await nav.getByRole("textbox", { name: "Find a screen" }).fill("cash receipt");
    await nav.getByRole("link", { name: "Cash receipt" }).first().click();
    await expect(page.getByRole("heading", { level: 1, name: "Cash receipt" })).toBeVisible();
    if (!isWide(page)) await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeHidden();
    await expectNoHorizontalScroll(page);
  });

  test("Home has no horizontal scroll", async ({ page }) => {
    await signIn(page);
    await expectNoHorizontalScroll(page);
  });
});
