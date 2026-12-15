import { z } from "zod";

// Login form validation rules : User name / Email / Mobile, Password, Financial year.
export const loginSchema = z.object({
  userName: z.string().trim().min(1, "Enter your user name, email or mobile number"),
  password: z.string().min(1, "Enter your password"),
  financialYear: z.string().min(1, "Choose the financial year"),
});
