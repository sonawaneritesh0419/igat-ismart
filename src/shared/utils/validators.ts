import { z } from "zod";
import { isValidApiDate } from "./formatDate";

// =====================================================================
// Common validation rules for all screens : PAN, GSTIN, pincode,
// email, phone, IATA code, amount, date, and date range. Use these in Zod schemas:
//   pan: v.pan(),  amount: v.amount(),  remarks: v.optionalText()
// Messages are in English (as per the wireframe).
// =====================================================================

export const PATTERNS = {
  pan: /^[A-Z]{5}[0-9]{4}[A-Z]$/,
  gstin: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/,
  pincode: /^[1-9][0-9]{5}$/,
  phone: /^[6-9][0-9]{9}$/,
  airlineCode: /^[A-Z0-9]{2}$/,
  iataAgentCode: /^[0-9]{7,8}$/,
  amount: /^\d+(\.\d{1,2})?$/,
  signedAmount: /^-?\d+(\.\d{1,2})?$/,
} as const;

const upper = (value: string) => value.trim().toUpperCase();

// Empty text -> undefined (the optional field will be omitted from the payload)
const emptyToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

export const v = {
  // Required text
  text: (message = "This field is required") => z.string().trim().min(1, message),

  //  Optional text: returns undefined when empty.
  optionalText: () => z.preprocess(emptyToUndefined, z.string().trim().optional()),

  // Required choice (dropdown / lookup code)
  choice: (message = "Choose a value") => z.string().min(1, message),

  pan: (message = "Enter a valid PAN, for example ABCDE1234F") =>
    z.string().transform(upper).pipe(z.string().regex(PATTERNS.pan, message)),

  gstin: (message = "Enter a valid 15-character GSTIN") =>
    z.string().transform(upper).pipe(z.string().regex(PATTERNS.gstin, message)),

  pincode: (message = "Enter a valid 6-digit pincode") =>
    z.string().trim().regex(PATTERNS.pincode, message),

  email: (message = "Enter a valid email address") => z.string().trim().email(message),

  phone: (message = "Enter a valid 10-digit mobile number") =>
    z.string().trim().regex(PATTERNS.phone, message),

  airlineCode: (message = "Enter a valid 2-character airline code") =>
    z.string().transform(upper).pipe(z.string().regex(PATTERNS.airlineCode, message)),

  iataAgentCode: (message = "Enter a valid 7 or 8 digit IATA code") =>
    z.string().trim().regex(PATTERNS.iataAgentCode, message),

  // Amount as decimal text, with a maximum of 2 decimal places. If allowZero=false, 0 is not allowed.
  amount: (options?: { allowZero?: boolean; allowNegative?: boolean; message?: string }) => {
    const message = options?.message ?? "Enter a valid amount";
    const pattern = options?.allowNegative ? PATTERNS.signedAmount : PATTERNS.amount;
    return z
      .string()
      .trim()
      .regex(pattern, message)
      .refine((value) => options?.allowZero !== false || Number(value) !== 0, {
        message: "Amount must be more than zero",
      });
  },

  optionalAmount: (message = "Enter a valid amount") =>
    z.preprocess(emptyToUndefined, z.string().trim().regex(PATTERNS.amount, message).optional()),

  //  Whole number (Series from, Pieces...)
  integer: (message = "Enter a whole number") => z.string().trim().regex(/^\d+$/, message),

  date: (message = "Choose a date") =>
    z.string().min(1, message).refine((value) => isValidApiDate(value), { message }),

  optionalDate: () =>
    z.preprocess(
      emptyToUndefined,
      z.string().refine((value) => isValidApiDate(value), { message: "Choose a valid date" }).optional(),
    ),

  checkbox: () => z.boolean().default(false),
};

// The "To" date must not be before the "From" date (Validity to, Date to).
// Use it on a schema like .superRefine(dateRangeRule("fromDate", "toDate")).
export function dateRangeRule<T extends Record<string, unknown>>(
  fromKey: keyof T & string,
  toKey: keyof T & string,
  message = "The end date cannot be before the start date",
) {
  return (values: T, ctx: z.RefinementCtx) => {
    const from = values[fromKey];
    const to = values[toKey];
    if (typeof from === "string" && typeof to === "string" && from && to && to < from) {
      ctx.addIssue({ code: "custom", path: [toKey], message });
    }
  };
}

// "Series to" must not be less than "Series from".
export function numberRangeRule<T extends Record<string, unknown>>(
  fromKey: keyof T & string,
  toKey: keyof T & string,
  message = "The end number cannot be less than the start number",
) {
  return (values: T, ctx: z.RefinementCtx) => {
    const from = Number(values[fromKey]);
    const to = Number(values[toKey]);
    if (values[fromKey] !== "" && values[toKey] !== "" && Number.isFinite(from) && Number.isFinite(to) && to < from) {
      ctx.addIssue({ code: "custom", path: [toKey], message });
    }
  };
}

// New password = Confirm password
export function sameValueRule<T extends Record<string, unknown>>(
  key: keyof T & string,
  confirmKey: keyof T & string,
  message = "The values do not match",
) {
  return (values: T, ctx: z.RefinementCtx) => {
    if (values[key] !== values[confirmKey]) {
      ctx.addIssue({ code: "custom", path: [confirmKey], message });
    }
  };
}

// ---- Password requirements (Change password, Reset password) ----
// A single list: both the live checklist on the screen and the mock server use it.
// The actual rule is enforced by the backend; client-side validation follows the Phase 8+ decision.
export const PASSWORD_RULES = [
  { id: "length", label: "Minimum 8 characters", test: (value: string) => value.length >= 8 },
  { id: "upper", label: "At least one uppercase letter (A–Z)", test: (value: string) => /[A-Z]/.test(value) },
  { id: "lower", label: "At least one lowercase letter (a–z)", test: (value: string) => /[a-z]/.test(value) },
  { id: "number", label: "At least one number (0–9)", test: (value: string) => /[0-9]/.test(value) },
  {
    id: "special",
    label: "At least one special character (@, #, $, etc.)",
    test: (value: string) => /[^A-Za-z0-9\s]/.test(value),
  },
] as const;

export function isStrongPassword(value: string): boolean {
  return PASSWORD_RULES.every((rule) => rule.test(value));
}

// ---- Partially mask the destination where the OTP was sent (u***@gmail.com, 99****7578) ----
export function maskEmail(email: string): string {
  const [name, domain] = email.trim().split("@");
  if (!name || !domain) return "***";
  return `${name[0]}***@${domain}`;
}

export function maskMobile(mobile: string): string {
  const digits = mobile.replace(/\D/g, "");
  if (digits.length < 6) return "******";
  return `${digits.slice(0, 2)}${"*".repeat(digits.length - 6)}${digits.slice(-4)}`;
}
