import { expect, test } from "@playwright/test";
import { choose, expectNoHorizontalScroll, signIn } from "./helpers";

// Complete one transaction (doc section 16): Sale invoice in mock mode.
test.describe("sale invoice", () => {
  test("fill, confirm, save, see it in the list and print it", async ({ page }) => {
    await signIn(page);
    await page.goto("/airlines/passenger-billing/sale-invoice");
    await expect(page.getByRole("heading", { level: 1, name: "Sale invoice" })).toBeVisible();
    await expectNoHorizontalScroll(page);

    await page.getByRole("button", { name: "Date" }).first().click();
    await page.locator("button[data-day]").nth(10).click();
    await choose(page, "Invoice type", "Domestic");
    await choose(page, "Cost centre", "Mumbai Sales");
    await choose(page, "Debtor classification", "Agent");
    await page.getByRole("combobox", { name: "Debtor", exact: true }).click();
    await page.keyboard.type("Sunrise");
    await page.getByRole("option").first().click();
    await page.getByLabel("Fare commissionable").fill("10000");
    await page.getByLabel("Taxes", { exact: true }).fill("1200.25");
    await page.getByLabel("Handling").fill("250");

    await expect(page.getByText("₹11,450.25").first()).toBeVisible(); // Net value displayed on the screen

    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.getByText("Save this sale invoice?")).toBeVisible();
    await page.getByRole("button", { name: "Save invoice" }).click();

    const toast = page.getByText(/Sale invoice SI\/2026-27\/\d+ saved\./);
    await expect(toast).toBeVisible();
    const number = (await toast.textContent())!.match(/SI\/2026-27\/\d+/)![0];
    await expect(page.getByRole("cell", { name: number })).toBeVisible();

    await page.getByRole("button", { name: "Print" }).click();
    await expect(page.getByRole("dialog").getByText(number).first()).toBeVisible();
  });
});
