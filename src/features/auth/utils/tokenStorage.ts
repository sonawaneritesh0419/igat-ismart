
// Access token is stored only in memory.
// Never store tokens in localStorage or sessionStorage.
// Refresh token is stored in an httpOnly cookie and cannot be accessed by JavaScript.
// If the backend changes how the cookie is handled, update only this file.


let accessToken: string | null = null;
let expiresAt: number | null = null;

export const tokenStorage = {
  get(): string | null {
    return accessToken;
  },
  set(token: string, expiresInSeconds?: number) {
    accessToken = token;
    expiresAt = expiresInSeconds ? Date.now() + expiresInSeconds * 1000 : null;
  },
  clear() {
    accessToken = null;
    expiresAt = null;
  },
  // Token expiry time in milliseconds. If unknown, use null.
  getExpiresAt(): number | null {
    return expiresAt;
  },
};


// User selects the financial year during login. It is also needed after page reload or in a new tab.
// It is not sensitive like a token, so it is stored in localStorage and removed on logout.
// Remove this if the backend provides the financial year in /auth/me.

const FY_KEY = "ismart-financial-year";

export const financialYearStorage = {
  get(): string | null {
    try {
      return localStorage.getItem(FY_KEY);
    } catch {
      return null;
    }
  },
  set(code: string) {
    try {
      localStorage.setItem(FY_KEY, code);
    } catch {
      // Not stored: User must select the financial year again after page reload.
    }
  },
  clear() {
    try {
      localStorage.removeItem(FY_KEY);
    } catch {
      // nothing
    }
  },
};
