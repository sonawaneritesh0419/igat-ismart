// After login, the backend returns the user and their permissions.
// Permissions use the "resource:action" format, e.g. "transaction:view".

export type AuthUser = {
  id: string;
  userName: string;
  displayName: string;
  roles: string[];
  permissions: string[];
  location: string;
};

export type FinancialYear = {
  code: string; // Example "2026-27"
  label: string; // Example "April 2026 – March 2027"
};

export type LoginRequest = {
  userName: string;
  password: string;
  financialYear: string;
};

export type LoginResponse = {
  accessToken: string;
  expiresIn: number; // seconds
  user: AuthUser;
};

// ---- My profile ----
export type Gender = "male" | "female" | "other";

export type UserProfile = {
  employeeId: string; // Read-only (provided by the backend).
  fullName: string;
  gender: Gender | "";
  dateOfBirth: string; // YYYY-MM-DD or ""
  email: string;
  mobile: string;
  department: string; // department code
  designation: string;
};
