import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({ toast: { error: vi.fn(), info: vi.fn(), success: vi.fn() } }));

import { apiClient, toApiError } from "./apiClient";
import { ENDPOINTS } from "./apiEndpoints";

const STRONG = "Igat@2026";

async function call(url: string, body: Record<string, unknown>, token?: string) {
  try {
    const response = await apiClient.post(url, body, {
      silent: true,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    return { status: response.status, data: response.data };
  } catch (caught) {
    const error = toApiError(caught);
    return { status: error.status, data: null, error };
  }
}

afterEach(() => vi.useRealTimers());

// OTP / Forgot Password security rules (mock server).
describe("account mock: forgot / reset password", () => {
  it("gives the same answer whether or not the account exists", async () => {
    const known = await call(ENDPOINTS.authForgotPassword, { channel: "email", identifier: "admin@igat.example" });
    const unknown = await call(ENDPOINTS.authForgotPassword, { channel: "email", identifier: "nobody@igat.example" });
    expect(known.status).toBe(200);
    expect(unknown.status).toBe(200);
    expect(Object.keys(known.data).sort()).toEqual(Object.keys(unknown.data).sort());
    expect(known.data.message).toBe(unknown.data.message);
    // If the account does not exist, the OTP can never be correct.
    expect((await call(ENDPOINTS.authForgotVerifyOtp, { challengeId: unknown.data.challengeId, otp: "123456" })).status).toBe(422);
  });

  it("locks the OTP after 3 incorrect attempts until a new OTP is requested after the cooldown", async () => {
    const started = await call(ENDPOINTS.authForgotPassword, { channel: "email", identifier: "admin@igat.example" });
    expect(started.data).toMatchObject({ maskedTarget: "a***@igat.example", expiresInSec: 600, resendAfterSec: 60, attemptsLeft: 3 });
    const id = started.data.challengeId;
    const first = await call(ENDPOINTS.authForgotVerifyOtp, { challengeId: id, otp: "000000" });
    expect(first.status).toBe(422);
    expect(first.error?.message).toContain("2 attempts left");
    await call(ENDPOINTS.authForgotVerifyOtp, { challengeId: id, otp: "000000" });
    expect((await call(ENDPOINTS.authForgotVerifyOtp, { challengeId: id, otp: "000000" })).status).toBe(429);
    // Even the correct OTP is rejected now.
    expect((await call(ENDPOINTS.authForgotVerifyOtp, { challengeId: id, otp: "123456" })).status).toBe(429);
    // Resend is not allowed before 60 seconds.
    expect((await call(ENDPOINTS.authForgotResendOtp, { challengeId: id })).status).toBe(429);

    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.now() + 61_000);
    const resent = await call(ENDPOINTS.authForgotResendOtp, { challengeId: id });
    expect(resent.status).toBe(200);
    expect(resent.data.attemptsLeft).toBe(3);
    const verified = await call(ENDPOINTS.authForgotVerifyOtp, { challengeId: id, otp: "123456" });
    expect(verified.status).toBe(200);
    // OTP can be used only once (single-use).
    expect((await call(ENDPOINTS.authForgotVerifyOtp, { challengeId: id, otp: "123456" })).status).toBe(410);
  });

  it("an OTP older than 10 minutes is refused", async () => {
    const started = await call(ENDPOINTS.authForgotPassword, { channel: "mobile", identifier: "9876500001" });
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.now() + 10 * 60_000 + 1000);
    expect((await call(ENDPOINTS.authForgotVerifyOtp, { challengeId: started.data.challengeId, otp: "123456" })).status).toBe(410);
  });

  it("resets with a single-use token and signs out existing sessions", async () => {
    const login = await call(ENDPOINTS.authLogin, { userName: "cargo.user", password: "demo123", financialYear: "2026-27" });
    const oldToken = login.data.accessToken;

    const started = await call(ENDPOINTS.authForgotPassword, { channel: "mobile", identifier: "9876500003" });
    expect(started.data.maskedTarget).toBe("98****0003");
    const verified = await call(ENDPOINTS.authForgotVerifyOtp, { challengeId: started.data.challengeId, otp: "123456" });
    const resetToken = verified.data.resetToken;

    const weak = await call(ENDPOINTS.authResetPassword, { resetToken, newPassword: "short", confirmPassword: "short" });
    expect(weak.error?.fieldErrors.newPassword).toBeTruthy();

    // Wait briefly so the old token is older than the new token.
    await new Promise((resolve) => setTimeout(resolve, 5));
    const reset = await call(ENDPOINTS.authResetPassword, { resetToken, newPassword: STRONG, confirmPassword: STRONG });
    expect(reset.status).toBe(204);
    expect((await call(ENDPOINTS.authResetPassword, { resetToken, newPassword: STRONG, confirmPassword: STRONG })).status).toBe(410);

    // Old session is invalid, old password no longer works, and new password works.
    const profile = await apiClient.get(ENDPOINTS.authProfile, { silent: true, headers: { Authorization: `Bearer ${oldToken}` } }).catch((e) => toApiError(e));
    expect((profile as { status: number }).status).toBe(401);
    expect((await call(ENDPOINTS.authLogin, { userName: "cargo.user", password: "demo123", financialYear: "2026-27" })).status).toBe(401);
    expect((await call(ENDPOINTS.authLogin, { userName: "cargo.user", password: STRONG, financialYear: "2026-27" })).status).toBe(200);
  });
});

describe("account mock: my profile", () => {
  it("reads and saves the profile; another user's email is refused", async () => {
    const login = await call(ENDPOINTS.authLogin, { userName: "airlines.user", password: "demo123", financialYear: "2026-27" });
    const headers = { Authorization: `Bearer ${login.data.accessToken}` };
    const current = (await apiClient.get(ENDPOINTS.authProfile, { headers })).data;
    expect(current.employeeId).toBe("EMP-0102");

    const duplicate = await apiClient.put(ENDPOINTS.authProfile, { ...current, email: "admin@igat.example" }, { headers, silent: true }).catch((e) => toApiError(e));
    expect((duplicate as { status: number }).status).toBe(409);

    const saved = await apiClient.put(ENDPOINTS.authProfile, { ...current, designation: "Senior Billing Executive", employeeId: "HACK" }, { headers });
    expect(saved.data.designation).toBe("Senior Billing Executive");
    expect(saved.data.employeeId).toBe("EMP-0102");
  });
});
