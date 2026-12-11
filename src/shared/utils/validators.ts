import { z } from "zod";
import { isValidApiDate } from "./formatDate";

// =====================================================================
// Sarva screens sathi samaik niyam (doc section 10 aani 12): PAN, GSTIN, pincode,
// email, phone, IATA code, amount, date, date range. Zod schema madhe vapra:
//   pan: v.pan(),  amount: v.amount(),  remarks: v.optionalText()
// Message English madhe (wireframe pramane).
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

// Rikama text -> undefined (optional field payload madhun suttel: doc section 10, rule 2)
const emptyToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

export const v = {
  // Required text
  text: (message = "This field is required") => z.string().trim().min(1, message),

  // Optional text: rikama asel tar undefined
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

  // Rakkam decimal text madhe, kamal 2 decimals. allowZero=false asel tar 0 chalnar nahi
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

  // Purna sankhya (Series from, Pieces...)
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

// "To" taarikh "From" chya aadhi nako (Validity to, Date to: doc section 10).
// Schema var .superRefine(dateRangeRule("fromDate", "toDate")) asa vapra.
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

// "Series to" "Series from" peksha kami nako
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
