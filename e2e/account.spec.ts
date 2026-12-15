import { expect, test, type Page } from "@playwright/test";
import { PASSWORD, signIn } from "./helpers";

const STRONG = "Igat@2026";

// Find required fields by their accessible name, including the "*" label.
function field(page: Page, name: string) {
  return page.getByRole("textbox", { name, exact: true });
}

async function typeOtp(page: Page, otp: string) {
  await page.getByLabel("Digit 1").click();
  await page.getByLabel("Digit 1").pressSequentially(otp);
}

// Forgot Password, My Profile, and Change Password
test.describe("account pages", () => {
  test("forgot password with mobile OTP, reset, then sign in with the new password", async ({ page }) => {
    await page.goto("/login");
    await page.getByRole("link", { name: "Forgot password?" }).click();
    await expect(page.getByRole("heading", { name: "Forgot Password?" })).toBeVisible();

    await page.getByText("Mobile OTP", { exact: true }).click();
    await field(page, "Registered Mobile Number").fill("9876500002");
    await page.getByRole("button", { name: "Send OTP" }).click();

    await expect(page.getByRole("heading", { name: "Verify OTP" })).toBeVisible();
    await expect(page.getByText("98****0002")).toBeVisible();
    await typeOtp(page, "123456");
    await page.getByRole("button", { name: "Verify OTP" }).click();

    await expect(page.getByRole("heading", { name: "Create New Password" })).toBeVisible();
    await field(page, "New Password").fill("short");
    await field(page, "Confirm New Password").fill("short");
    await page.getByRole("button", { name: "Reset Password" }).click();
    await expect(page.getByText("Password does not meet the requirements below.")).toBeVisible();

    await field(page, "New Password").fill(STRONG);
    await field(page, "Confirm New Password").fill(STRONG);
    await page.getByRole("button", { name: "Reset Password" }).click();
    await expect(page.getByRole("heading", { name: "Password Changed!" })).toBeVisible();

    await page.getByRole("link", { name: "Go To Login" }).click();
    await expect(page.getByText("April 2026 – March 2027")).toBeVisible();
    await page.getByLabel("User name").fill("airlines.user");
    await page.getByLabel("Password", { exact: true }).fill(STRONG);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Home" })).toBeVisible();
  });

  test("my profile: edit and save updates the header name", async ({ page }) => {
    await signIn(page);
    await page.getByRole("link", { name: /My Profile/ }).click();
    await expect(page.getByRole("heading", { level: 1, name: "My Profile" })).toBeVisible();
    await expect(page.getByText("EMP-0001")).toBeVisible();

    await field(page, "Full Name").fill("Admin Updated");
    await field(page, "Designation").fill("Head of IT");
    await page.getByRole("button", { name: "Save Profile" }).click();
    await expect(page.getByText("Profile saved.")).toBeVisible();
    await expect(page.getByRole("link", { name: "My Profile (Admin Updated)" })).toBeVisible();
  });

  test("change password shows server errors and the requirements", async ({ page }) => {
    await signIn(page);
    await page.goto("/masters/employees-access/change-password");
    await expect(page.getByText("Password Requirements")).toBeVisible();
    await field(page, "Current Password").fill("wrong");
    await field(page, "New Password").fill(PASSWORD);
    await field(page, "Confirm New Password").fill("different");
    await page.getByRole("button", { name: "Update Password" }).click();
    await expect(page.getByText("Current password is not correct.")).toBeVisible();
    await expect(page.getByText("Passwords do not match.")).toBeVisible();
  });
});
