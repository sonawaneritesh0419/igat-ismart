import type { AuthUser, UserProfile } from "@/shared/types";
import { PATTERNS, isStrongPassword, maskEmail, maskMobile } from "@/shared/utils/validators";
import { ENDPOINTS } from "./apiEndpoints";
import { MOCK_OTP, MOCK_PASSWORD, mockDepartments, mockProfiles, mockUsers } from "./mockData";

// =====================================================================
// Account mock (OTP, Forgot / Reset Password, Change Password, My Profile).
// Used only when VITE_USE_MOCK=true. The real backend will enforce these rules on the server:
// - Check for duplicate email / mobile numbers in the profile.
// - OTP: 6 digits, expires in 10 minutes, 3 incorrect attempts, resend after 60 seconds,
//   single-use OTP, resend limit (rate limiting).
// - Forgot Password: Never reveal whether an account exists (always return a generic response).
// - Reset Password: Only with a verified, non-expired reset token; then invalidate old sessions.
// - Store passwords as HASHES (bcrypt / Argon2). In mock mode, they are stored only in memory (cleared on reload).
// =====================================================================

type Reply = { status: number; data?: unknown; headers?: Record<string, string> };
type Ctx = { body: Record<string, unknown>; token: string | null };
type Route = { method: string; path: string; handler: (ctx: Ctx) => Reply };

export const OTP_TTL_SEC = 10 * 60;
export const OTP_MAX_ATTEMPTS = 3;
export const OTP_RESEND_COOLDOWN_SEC = 60;
const OTP_MAX_RESENDS = 5;
const RESET_TOKEN_TTL_MS = 15 * 60 * 1000;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---- Account store (memory) ----
const passwords = new Map<string, string>(mockUsers.map((user) => [user.id, MOCK_PASSWORD]));
// Revoke previous tokens when the password is changed or reset.
const sessionsRevokedAt = new Map<string, number>();

type Channel = "email" | "mobile";
type Challenge = {
  id: string;
  purpose: "reset";
  // reset: null if the account does not exist (the response remains generic).
  userId: string | null;
  channel: Channel;
  target: string;
  otp: string | null;
  expiresAt: number;
  attemptsLeft: number;
  resendAvailableAt: number;
  resendsLeft: number;
};

const challenges = new Map<string, Challenge>();
const resetTokens = new Map<string, { userId: string | null; expiresAt: number }>();

function randomId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function invalid(errors: Record<string, string>, message = "Please correct the highlighted fields."): Reply {
  return { status: 422, data: { message, errors } };
}

function profileOf(userId: string): UserProfile | undefined {
  return mockProfiles[userId];
}

function findUserByContact(kind: Channel, value: string): AuthUser | undefined {
  const wanted = kind === "email" ? value.toLowerCase() : value;
  return mockUsers.find((user) => {
    const profile = profileOf(user.id);
    if (!profile) return false;
    return kind === "email" ? profile.email.toLowerCase() === wanted : profile.mobile === wanted;
  });
}

// Login: User name, email, or mobile number.
export function findLoginUser(identifier: string): AuthUser | undefined {
  const value = identifier.trim().toLowerCase();
  if (!value) return undefined;
  return (
    mockUsers.find((user) => user.userName === value) ??
    findUserByContact(EMAIL.test(value) ? "email" : "mobile", value)
  );
}

export function checkPassword(userId: string, password: unknown): boolean {
  return typeof password === "string" && passwords.get(userId) === password;
}

// Token creation time (mock-access.<user>.<time>): Tokens issued before a password change are invalid.
export function isTokenRevoked(userId: string, token: string): boolean {
  const issuedAt = Number(token.split(".")[2]);
  return Number.isFinite(issuedAt) && issuedAt < (sessionsRevokedAt.get(userId) ?? 0);
}

function revokeSessions(userId: string, clearSession: (userId: string) => void) {
  sessionsRevokedAt.set(userId, Date.now());
  clearSession(userId);
}

function challengeView(item: Challenge) {
  const now = Date.now();
  return {
    challengeId: item.id,
    channel: item.channel,
    maskedTarget: item.channel === "email" ? maskEmail(item.target) : maskMobile(item.target),
    expiresInSec: Math.max(0, Math.round((item.expiresAt - now) / 1000)),
    resendAfterSec: Math.max(0, Math.ceil((item.resendAvailableAt - now) / 1000)),
    attemptsLeft: item.attemptsLeft,
  };
}

function newChallenge(fields: Omit<Challenge, "id" | "expiresAt" | "attemptsLeft" | "resendAvailableAt" | "resendsLeft">): Challenge {
  const now = Date.now();
  const item: Challenge = {
    ...fields,
    id: randomId(fields.purpose),
    expiresAt: now + OTP_TTL_SEC * 1000,
    attemptsLeft: OTP_MAX_ATTEMPTS,
    resendAvailableAt: now + OTP_RESEND_COOLDOWN_SEC * 1000,
    resendsLeft: OTP_MAX_RESENDS,
  };
  challenges.set(item.id, item);
  return item;
}

// Verify OTP: If correct, remove the challenge (single-use) and return it.
function verifyOtp(purpose: Challenge["purpose"], body: Record<string, unknown>): Challenge | Reply {
  const item = challenges.get(text(body.challengeId));
  const otp = text(body.otp);
  if (!item || item.purpose !== purpose) {
    return { status: 410, data: { message: "This OTP request is no longer valid. Please start again." } };
  }
  if (Date.now() > item.expiresAt) {
    return { status: 410, data: { message: "OTP has expired. Please request a new OTP.", attemptsLeft: item.attemptsLeft } };
  }
  if (item.attemptsLeft <= 0) {
    return { status: 429, data: { message: "Too many incorrect attempts. Please request a new OTP.", attemptsLeft: 0 } };
  }
  if (!/^\d{6}$/.test(otp)) return invalid({ otp: "Enter the 6-digit OTP." });
  if (item.otp === null || otp !== item.otp) {
    item.attemptsLeft -= 1;
    if (item.attemptsLeft <= 0) {
      return { status: 429, data: { message: "Too many incorrect attempts. Please request a new OTP.", attemptsLeft: 0 } };
    }
    const left = item.attemptsLeft;
    return {
      status: 422,
      data: {
        message: `Incorrect OTP. ${left} ${left === 1 ? "attempt" : "attempts"} left.`,
        attemptsLeft: left,
        errors: { otp: "Incorrect OTP." },
      },
    };
  }
  challenges.delete(item.id);
  return item;
}

function resendOtp(purpose: Challenge["purpose"], body: Record<string, unknown>): Reply {
  const item = challenges.get(text(body.challengeId));
  if (!item || item.purpose !== purpose) {
    return { status: 410, data: { message: "This OTP request is no longer valid. Please start again." } };
  }
  const now = Date.now();
  if (now < item.resendAvailableAt) {
    const wait = Math.ceil((item.resendAvailableAt - now) / 1000);
    return { status: 429, data: { message: `Please wait ${wait} seconds before requesting a new OTP.` } };
  }
  if (item.resendsLeft <= 0) {
    return { status: 429, data: { message: "Too many OTP requests. Please try again later." } };
  }
  item.otp = item.userId ? MOCK_OTP : null;
  item.expiresAt = now + OTP_TTL_SEC * 1000;
  item.attemptsLeft = OTP_MAX_ATTEMPTS;
  item.resendAvailableAt = now + OTP_RESEND_COOLDOWN_SEC * 1000;
  item.resendsLeft -= 1;
  return { status: 200, data: challengeView(item) };
}

function passwordErrors(body: Record<string, unknown>, field = "password", confirmField = "confirmPassword") {
  const errors: Record<string, string> = {};
  const password = typeof body[field] === "string" ? (body[field] as string) : "";
  if (!isStrongPassword(password)) errors[field] = "Password does not meet the requirements below.";
  if (password !== body[confirmField]) errors[confirmField] = "Passwords do not match.";
  return { errors, password };
}

function profileErrors(body: Record<string, unknown>, selfId: string | null) {
  const errors: Record<string, string> = {};
  const email = text(body.email).toLowerCase();
  const mobile = text(body.mobile);
  if (text(body.fullName).length < 2) errors.fullName = "Enter your full name.";
  if (!EMAIL.test(email)) errors.email = "Enter a valid email address.";
  else {
    const owner = findUserByContact("email", email);
    if (owner && owner.id !== selfId) errors.email = "An account with this email address already exists.";
  }
  if (!PATTERNS.phone.test(mobile)) errors.mobile = "Enter a valid 10-digit mobile number.";
  else {
    const owner = findUserByContact("mobile", mobile);
    if (owner && owner.id !== selfId) errors.mobile = "An account with this mobile number already exists.";
  }
  return { errors, email, mobile };
}

export function accountRoutes(deps: {
  currentUser: (token: string | null) => AuthUser | null;
  clearSession: (userId: string) => void;
  unauthorized: Reply;
}): Route[] {
  const { currentUser, clearSession, unauthorized } = deps;
  return [
    // ===== Forgot / reset password =====
    {
      method: "POST",
      path: ENDPOINTS.authForgotPassword,
      handler: ({ body }) => {
        const channel = text(body.channel);
        const identifier = text(body.identifier);
        if (channel !== "email" && channel !== "mobile") return invalid({ channel: "Choose Email OTP or Mobile OTP." });
        if (channel === "email" && !EMAIL.test(identifier)) return invalid({ identifier: "Enter a valid email address." });
        if (channel === "mobile" && !PATTERNS.phone.test(identifier)) {
          return invalid({ identifier: "Enter a valid 10-digit mobile number." });
        }
        const user = findUserByContact(channel, identifier);
        // Return the same response whether or not the account exists (generic): Send OTP only for valid accounts.
        const item = newChallenge({
          purpose: "reset",
          userId: user?.id ?? null,
          channel,
          target: channel === "email" ? identifier.toLowerCase() : identifier,
          otp: user ? MOCK_OTP : null,
        });
        return {
          status: 200,
          data: {
            ...challengeView(item),
            message: "If an account exists for these details, an OTP has been sent.",
          },
        };
      },
    },
    {
      method: "POST",
      path: ENDPOINTS.authForgotVerifyOtp,
      handler: ({ body }) => {
        const result = verifyOtp("reset", body);
        if (!("purpose" in result)) return result;
        const resetToken = randomId("reset");
        resetTokens.set(resetToken, { userId: result.userId, expiresAt: Date.now() + RESET_TOKEN_TTL_MS });
        return { status: 200, data: { resetToken } };
      },
    },
    { method: "POST", path: ENDPOINTS.authForgotResendOtp, handler: ({ body }) => resendOtp("reset", body) },
    {
      method: "POST",
      path: ENDPOINTS.authResetPassword,
      handler: ({ body }) => {
        const tokenText = text(body.resetToken);
        const record = resetTokens.get(tokenText);
        if (!record || !record.userId || Date.now() > record.expiresAt) {
          resetTokens.delete(tokenText);
          return { status: 410, data: { message: "Your reset link has expired. Please request a new OTP." } };
        }
        const { errors, password } = passwordErrors(body, "newPassword", "confirmPassword");
        if (Object.keys(errors).length) return invalid(errors);
        // Token can be used only once (single-use); invalidate old sessions.
        resetTokens.delete(tokenText);
        passwords.set(record.userId, password);
        revokeSessions(record.userId, clearSession);
        return { status: 204 };
      },
    },

    // ===== Change password (login kelela user) =====
    {
      method: "POST",
      path: ENDPOINTS.authChangePassword,
      handler: ({ token, body }) => {
        const user = currentUser(token);
        if (!user) return unauthorized;
        const errors: Record<string, string> = {};
        if (!checkPassword(user.id, body.currentPassword)) errors.currentPassword = "Current password is not correct.";
        const { errors: pwErrors, password } = passwordErrors(body, "newPassword", "confirmPassword");
        Object.assign(errors, pwErrors);
        if (!errors.newPassword && password === body.currentPassword) {
          errors.newPassword = "New password must be different from the current password.";
        }
        if (Object.keys(errors).length) return invalid(errors);
        passwords.set(user.id, password);
        revokeSessions(user.id, clearSession);
        return { status: 204 };
      },
    },

    // ===== My profile =====
    {
      method: "GET",
      path: ENDPOINTS.authProfile,
      handler: ({ token }) => {
        const user = currentUser(token);
        if (!user) return unauthorized;
        const profile = profileOf(user.id);
        return { status: 200, data: profile ? { ...profile } : null };
      },
    },
    {
      method: "PUT",
      path: ENDPOINTS.authProfile,
      handler: ({ token, body }) => {
        const user = currentUser(token);
        const current = user ? profileOf(user.id) : undefined;
        if (!user || !current) return unauthorized;
        const { errors, email, mobile } = profileErrors(body, user.id);
        const gender = text(body.gender);
        if (gender && !["male", "female", "other"].includes(gender)) errors.gender = "Choose a valid gender.";
        const dateOfBirth = text(body.dateOfBirth);
        if (dateOfBirth && (!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth) || dateOfBirth > new Date().toISOString().slice(0, 10))) {
          errors.dateOfBirth = "Enter a valid date of birth.";
        }
        const department = text(body.department);
        if (department && !mockDepartments.some((item) => item.code === department)) {
          errors.department = "Choose a valid department.";
        }
        if (Object.keys(errors).length) {
          const onlyDuplicates = Object.values(errors).every((message) => message.includes("already exists"));
          return onlyDuplicates
            ? { status: 409, data: { message: "These contact details belong to another account.", errors } }
            : invalid(errors);
        }
        // Employee ID is managed by the backend; users cannot change it.
        const updated: UserProfile = {
          ...current,
          fullName: text(body.fullName),
          gender: gender as UserProfile["gender"],
          dateOfBirth,
          email,
          mobile,
          department,
          designation: text(body.designation).slice(0, 100),
        };
        mockProfiles[user.id] = updated;
        // Create a new object (the user stored in Redux during login is frozen; do not modify it directly).
        const index = mockUsers.findIndex((item) => item.id === user.id);
        if (index >= 0) mockUsers[index] = { ...mockUsers[index], displayName: updated.fullName };
        return { status: 200, data: { ...updated } };
      },
    },
    { method: "GET", path: ENDPOINTS.departments, handler: () => ({ status: 200, data: mockDepartments }) },
  ];
}
