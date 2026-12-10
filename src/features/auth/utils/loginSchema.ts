import { z } from "zod";

// Login form rules: Username, Password, and Financial Year.
export const loginSchema = z.object({
  userName: z.string().trim().min(1, "Enter your user name"),
  password: z.string().min(1, "Enter your password"),
  financialYear: z.string().min(1, "Choose the financial year"),
});
